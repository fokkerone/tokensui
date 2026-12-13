import { componentForSlot } from './selection'

/** Interaction states count as used: a button's hover colour belongs to the button even when not hovered */
const STATES = /:(?:hover|focus|focus-visible|focus-within|active|visited)\b/g
const PSEUDO_ELEMENT = /::?(?:before|after|placeholder|selection|marker|file-selector-button|backdrop)\b/g
const DEFINITION = /--c-[\w-]+\s*:[^;}]*/g
const CONSUMED = /var\(--c-([\w-]+)/g

interface Rule {
  selector: string
  consumed: string[]
}

function collect(list: CSSRuleList, out: Rule[]) {
  for (const rule of Array.from(list)) {
    if (rule instanceof CSSStyleRule) {
      // Nested rules (`&:hover { … }`) are part of cssText; match on the outer selector only
      const consumed = [...rule.cssText.replace(DEFINITION, '').matchAll(CONSUMED)].map((m) => m[1])
      if (consumed.length) out.push({ selector: rule.selectorText.replace(PSEUDO_ELEMENT, '').replace(STATES, ''), consumed })
    } else if (rule instanceof CSSMediaRule) {
      if (window.matchMedia(rule.conditionText).matches) collect(rule.cssRules, out)
    } else if ('cssRules' in rule) {
      collect((rule as CSSGroupingRule).cssRules, out)
    }
  }
}

/** All style rules that consume a `--c-*` variable, with their selectors made state-agnostic */
export function consumingRules(doc: Document = document): Rule[] {
  const out: Rule[] = []
  for (const sheet of Array.from(doc.styleSheets)) {
    try {
      collect(sheet.cssRules, out)
    } catch {
      // cross-origin sheet
    }
  }
  return out
}

const matches = (el: Element, selector: string) => {
  try {
    return el.matches(selector || '*')
  } catch {
    return false
  }
}

/** Public tokens of component `name` (e.g. `card-header-px`) that the elements consume via `--c-*` */
export function usedTokens(elements: readonly Element[], name: string, rules = consumingRules()): Set<string> {
  const prefix = `${name}-`
  const used = new Set<string>()
  for (const el of elements) {
    for (const r of rules) {
      if (!r.consumed.some((c) => c.startsWith(prefix)) || !matches(el, r.selector)) continue
      r.consumed.forEach((c) => c.startsWith(prefix) && used.add(c))
    }
    for (const m of (el.getAttribute('style') ?? '').matchAll(CONSUMED)) if (m[1].startsWith(prefix)) used.add(m[1])
  }
  return used
}

/** `scope` and its descendants that belong to `name`: their nearest `data-slot` (or `scope` itself) is one of name's slots */
export function ownElements(scope: Element, name: string, names: readonly string[]): Element[] {
  const out = [scope]
  for (const el of Array.from(scope.querySelectorAll('*'))) {
    const slotted = el.closest('[data-slot]')
    if (!slotted || !scope.contains(slotted)) {
      out.push(el)
      continue
    }
    const slot = slotted.getAttribute('data-slot') ?? ''
    if (componentForSlot(slot, names) === name) out.push(el)
  }
  return out
}

/**
 * Context tokens of `name` (`input-group-button-height-xs`) in use: a `child` component inside one of
 * the scopes consumes the token the context sets (`--c-button-height-xs`).
 */
export function usedContextTokens(scopes: readonly Element[], name: string, children: readonly string[], names: readonly string[], rules = consumingRules()): Set<string> {
  const used = new Set<string>()
  for (const child of children) {
    const els = scopes.flatMap((s) =>
      Array.from(s.querySelectorAll('[data-slot]')).filter((el) => componentForSlot(el.getAttribute('data-slot') ?? '', names) === child),
    )
    const roots = els.filter((el) => !els.some((o) => o !== el && o.contains(el)))
    const own = roots.flatMap((r) => ownElements(r, child, names))
    for (const t of usedTokens(own, child, rules)) used.add(`${name}-${t}`)
  }
  return used
}

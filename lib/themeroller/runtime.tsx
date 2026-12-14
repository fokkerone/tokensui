'use client'

import { useEffect } from 'react'
import { compileCss } from './css'
import { STYLE_ID } from './constants'
import { getState, hydrate, subscribe } from './store'

function apply() {
  const css = compileCss(getState())
  let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
  if (!css) return el?.remove()
  if (!el) {
    el = document.createElement('style')
    el.id = STYLE_ID
    document.head.appendChild(el)
  }
  if (el.textContent !== css) el.textContent = css
}

/** Mounted once in the root layout: keeps the custom theme live on every page. */
export function ThemeRollerRuntime() {
  useEffect(() => {
    hydrate()
    apply()
    const off = subscribe(apply)
    return () => {
      off()
    }
  }, [])
  return null
}

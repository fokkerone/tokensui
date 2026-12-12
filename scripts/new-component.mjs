#!/usr/bin/env node
/**
 * new-component.mjs — scaffold a new component.
 *
 * Usage:  node scripts/new-component.mjs <kebab-name> ["Description"]
 * Creates
 *   tokens/components/<name>.json          component tokens
 *   registry/default/ui/<name>/            base.tsx, variants.ts, tokens.ts, <name>.module.css
 *   registry/default/components/<name>/default.tsx   docs example
 *   content/docs/(components)/<name>/index.mdx
 * Then runs  sd.config.mjs  (generates tokens.module.css), inject, and the checker.
 * Afterwards: node scripts/build-registry.mjs
 */
import { existsSync, mkdirSync, writeFileSync } from 'fs'
import path from 'path'
import { execSync } from 'child_process'
import { fileURLToPath } from 'url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const [name, description] = args.filter((a) => !a.startsWith('--'))

if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error('Usage: node scripts/new-component.mjs <kebab-name> ["Description"]')
  process.exit(1)
}

const Pascal = name.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('')
const Title = name.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join(' ')
const desc = description || `A ${Title} component.`
const UP = name.toUpperCase().replace(/-/g, '_')

const ui = path.join(ROOT, 'registry/default/ui', name)
const ex = path.join(ROOT, 'registry/default/components', name)
const doc = path.join(ROOT, 'content/docs/(components)', name)
const tokenFile = path.join(ROOT, 'tokens/components', `${name}.json`)

for (const p of [ui, ex, doc, tokenFile]) {
  if (existsSync(p)) {
    console.error(`Already exists: ${path.relative(ROOT, p)}`)
    process.exit(1)
  }
}

const write = (file, content) => {
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, content)
  console.log('  +', path.relative(ROOT, file))
}

write(
  tokenFile,
  JSON.stringify(
    {
      [name]: {
        radius: { $type: 'dimension', $value: 'var(--components-radius-md)', $description: 'Corner radius' },
        px: { $type: 'dimension', $value: 'var(--components-px-sm)', $description: 'Horizontal padding' },
        py: { $type: 'dimension', $value: 'var(--components-px-xs)', $description: 'Vertical padding' },
        bg: { $type: 'color', $value: 'var(--muted)', $description: 'Background' },
        fg: { $type: 'color', $value: 'var(--foreground)', $description: 'Text colour' },
        gap: { $type: 'dimension', $value: 'var(--components-gap-sm)', $description: 'Gap between children' },
      },
    },
    null,
    2,
  ) + '\n',
)

write(
  path.join(ui, 'tokens.ts'),
  `export const ${UP}_VARS = {
  radius: '--${name}-radius',
  px: '--${name}-px',
  py: '--${name}-py',
  gap: '--${name}-gap',
  bg: '--${name}-bg',
  fg: '--${name}-fg',
} as const
`,
)

{
  write(
    path.join(ui, `${name}.module.css`),
    `@layer components {
  .default {
    background-color: var(--c-${name}-bg);
    color: var(--c-${name}-fg);
  }
}
`,
  )
}

write(
  path.join(ui, 'variants.ts'),
  `import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './${name}.module.css'

const ${name.replace(/-(\w)/g, (_, c) => c.toUpperCase())}Variants = cva(
  \`flex items-center rounded-(--c-${name}-radius) gap-(--c-${name}-gap) px-(--c-${name}-px) py-(--c-${name}-py) \${styles.root}\`,
  {
    variants: {
      variant: {
        default: \`\${local.default}\`,
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export { ${name.replace(/-(\w)/g, (_, c) => c.toUpperCase())}Variants }
`,
)

const vname = name.replace(/-(\w)/g, (_, c) => c.toUpperCase())
write(
  path.join(ui, 'base.tsx'),
  `import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { ${vname}Variants } from "./variants";

function ${Pascal}({
  className,
  variant = "default",
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof ${vname}Variants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn(${vname}Variants({ variant }), className) },
      props,
    ),
    render,
    state: { slot: "${name}", variant },
  });
}

export { ${Pascal} };
`,
)

write(
  path.join(ex, 'default.tsx'),
  `import { ${Pascal} } from "@/registry/default/ui/${name}/base";

export default function Component() {
  return <${Pascal}>${Title}</${Pascal}>;
}
`,
)

write(
  path.join(doc, 'index.mdx'),
  `---
title: ${Title}
description: ${desc}
component: true
---

<ExamplePreview path="${name}/default" />

## Installation

<Tabs defaultValue="cli">

<TabsList>
  <TabsTrigger value="cli">CLI</TabsTrigger>
  <TabsTrigger value="manual">Manual</TabsTrigger>
</TabsList>

<TabsContent value="cli">
  <CliCommands name="${name}" />
</TabsContent>

<TabsContent value="manual">
<Steps>

<Step>
Install the following dependencies:

\`\`\`bash
npm i @base-ui/react
\`\`\`

</Step>

<Step>
Copy and paste the following code into your project’s \`components/ui/${name}/base.tsx\` file.

<ComponentPreview name="${name}/base" />

</Step>

</Steps>

</TabsContent>

</Tabs>

## Examples

### Default

<ComponentPreview name="${name}/default" />
`,
)

console.log('\nGenerating tokens…')
const run = (c) => execSync(c, { cwd: ROOT, stdio: 'inherit' })
run('node sd.config.mjs > /dev/null')
run('node scripts/inject-component-tokens.mjs > /dev/null')
run('node scripts/generate-roller-previews.mjs')
run('node scripts/check-component-tokens.mjs')
console.log(`\nDone. Next: node scripts/build-registry.mjs, then open /docs/${name}`)

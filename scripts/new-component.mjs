#!/usr/bin/env node
/**
 * new-component.mjs — scaffold a new component.
 *
 * Usage:  node scripts/new-component.mjs <kebab-name> ["Description"]
 * Creates
 *   tokens/components/<name>.json          component tokens
 *   registry/default/ui/<name>/            base.tsx, variants.ts, <name>.module.css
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

const vname = name.replace(/-(\w)/g, (_, c) => c.toUpperCase())
{
  write(
    path.join(ui, `${name}.module.css`),
    `/* Layer order (same as styles/globals.css): repeated here because the bundler may load this file before globals.css. */
@layer theme, base, tokens, component-tokens, theme-overrides, components, utilities;

/* Rule 2.4: everything a ${name} token can override lives here; plain Tailwind stays in variants.ts. */
@layer components {
  .${vname} {
    gap: var(--c-${name}-gap);
    border-radius: var(--c-${name}-radius);
    padding-inline: var(--c-${name}-px);
    padding-block: var(--c-${name}-py);
  }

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
  \`flex items-center \${styles.root} \${local.${vname}}\`,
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

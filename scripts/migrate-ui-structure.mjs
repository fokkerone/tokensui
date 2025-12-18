#!/usr/bin/env node
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const uiDir = path.join(rootDir, 'registry', 'default', 'ui');
const componentsDir = path.join(rootDir, 'registry', 'default', 'components');

const COMPONENTS = [
  'accordion',
  'alert-dialog',
  'avatar',
  'badge',
  'breadcrumb',
  'checkbox',
  'collapsible',
  'combobox',
  'context-menu',
  'dialog',
  'input',
  'menubar',
  'navigation-menu',
  'phone-input',
  'popover',
  'progress',
  'radio-group',
  'scroll-area',
  'select',
  'separator',
  'sheet',
  'slider',
  'switch',
  'tabs',
  'toggle-group',
  'toggle',
  'tooltip',
];

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function migrateComponent(componentName) {
  console.log(`\n📦 Migrating: ${componentName}`);

  const radixFile = path.join(uiDir, `${componentName}.tsx`);
  const baseDir = path.join(uiDir, `base-${componentName}`);
  const baseFile = path.join(baseDir, 'index.tsx');
  const newDir = path.join(uiDir, componentName);

  // Check if files exist
  const radixExists = await fileExists(radixFile);
  const baseExists = await fileExists(baseFile);

  if (!radixExists && !baseExists) {
    console.log(`  ⚠️  Skipping: Neither Radix nor Base UI version found`);
    return { success: false, reason: 'no-files' };
  }

  // Create new directory
  await fs.mkdir(newDir, { recursive: true });
  console.log(`  ✓ Created directory: ${componentName}/`);

  // Move Radix version if exists
  if (radixExists) {
    const newRadixFile = path.join(newDir, 'radix.tsx');
    await fs.rename(radixFile, newRadixFile);
    console.log(`  ✓ Moved ${componentName}.tsx → ${componentName}/radix.tsx`);
  }

  // Move Base UI version if exists
  if (baseExists) {
    const newBaseFile = path.join(newDir, 'base.tsx');
    const baseContent = await fs.readFile(baseFile, 'utf-8');

    // Update CSS module import path in base.tsx
    const updatedContent = baseContent.replace(/from ['"]\.\/base\.(\w+)\.module\.css['"]/g, `from './$1.module.css'`);

    await fs.writeFile(newBaseFile, updatedContent, 'utf-8');
    console.log(`  ✓ Created ${componentName}/base.tsx`);

    // Copy CSS module if exists
    const cssFiles = await fs.readdir(baseDir);
    for (const file of cssFiles) {
      if (file.endsWith('.module.css')) {
        const oldCssPath = path.join(baseDir, file);
        const newCssName = file.replace(/^base\./, '');
        const newCssPath = path.join(newDir, newCssName);
        await fs.copyFile(oldCssPath, newCssPath);
        console.log(`  ✓ Copied CSS: ${file} → ${newCssName}`);
      }
    }
  }

  // Create index.tsx with exports
  const indexContent = radixExists ? `export * from './radix'\n` : `export * from './base'\n`;

  await fs.writeFile(path.join(newDir, 'index.tsx'), indexContent, 'utf-8');
  console.log(`  ✓ Created ${componentName}/index.tsx`);

  return { success: true, hasRadix: radixExists, hasBase: baseExists };
}

async function updateComponentImports(componentName, hasRadix, hasBase) {
  console.log(`\n🔧 Updating imports for: ${componentName}`);

  // Update Radix component imports
  if (hasRadix) {
    const radixComponentDir = path.join(componentsDir, componentName);
    if (await fileExists(radixComponentDir)) {
      const files = await fs.readdir(radixComponentDir);

      for (const file of files) {
        if (!file.endsWith('.tsx')) continue;

        const filePath = path.join(radixComponentDir, file);
        let content = await fs.readFile(filePath, 'utf-8');

        // Replace imports
        const oldImport = `@/registry/default/ui/${componentName}`;
        const newImport = `@/registry/default/ui/${componentName}/radix`;

        if (content.includes(oldImport)) {
          content = content.replace(
            new RegExp(`(['"])@/registry/default/ui/${componentName}(['"])`, 'g'),
            `$1${newImport}$2`,
          );
          await fs.writeFile(filePath, content, 'utf-8');
          console.log(`  ✓ Updated: components/${componentName}/${file}`);
        }
      }
    }
  }

  // Update Base UI component imports
  if (hasBase) {
    const baseComponentDir = path.join(componentsDir, `base-${componentName}`);
    if (await fileExists(baseComponentDir)) {
      const files = await fs.readdir(baseComponentDir);

      for (const file of files) {
        if (!file.endsWith('.tsx')) continue;

        const filePath = path.join(baseComponentDir, file);
        let content = await fs.readFile(filePath, 'utf-8');

        // Replace imports (both with /index and without)
        const patterns = [
          new RegExp(`(['"])@/registry/default/ui/base-${componentName}/index(['"])`, 'g'),
          new RegExp(`(['"])@/registry/default/ui/base-${componentName}(['"])`, 'g'),
        ];

        let updated = false;
        for (const pattern of patterns) {
          if (content.match(pattern)) {
            content = content.replace(pattern, `$1@/registry/default/ui/${componentName}/base$2`);
            updated = true;
          }
        }

        if (updated) {
          await fs.writeFile(filePath, content, 'utf-8');
          console.log(`  ✓ Updated: components/base-${componentName}/${file}`);
        }
      }
    }
  }
}

async function main() {
  console.log('🚀 Starting UI component structure migration...\n');
  console.log(`📋 Components to migrate: ${COMPONENTS.length}`);

  const results = [];

  for (const component of COMPONENTS) {
    try {
      const result = await migrateComponent(component);
      if (result.success) {
        await updateComponentImports(component, result.hasRadix, result.hasBase);
        results.push({ component, success: true });
      } else {
        results.push({ component, success: false, reason: result.reason });
      }
    } catch (error) {
      console.error(`  ❌ Error migrating ${component}:`, error.message);
      results.push({ component, success: false, error: error.message });
    }
  }

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('📊 Migration Summary');
  console.log('='.repeat(60));

  const successful = results.filter((r) => r.success);
  const failed = results.filter((r) => !r.success);

  console.log(`✅ Successful: ${successful.length}`);
  console.log(`❌ Failed: ${failed.length}`);

  if (failed.length > 0) {
    console.log('\nFailed components:');
    failed.forEach((r) => {
      console.log(`  - ${r.component}: ${r.reason || r.error}`);
    });
  }

  console.log('\n✨ Migration complete!');
}

main().catch(console.error);

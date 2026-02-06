#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const COMPONENTS_DIR = path.join(rootDir, "content", "docs", "(components)");

async function migrateComponent(filePath) {
  const fileName = path.basename(filePath, ".mdx");
  const componentDir = path.join(COMPONENTS_DIR, fileName);
  const originalContent = await fs.readFile(filePath, "utf-8");

  // Parse frontmatter
  const frontmatterMatch = originalContent.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatterMatch) {
    console.log(`Skipping ${fileName}: No frontmatter`);
    return;
  }

  const frontmatter = frontmatterMatch[1];
  const body = originalContent.slice(frontmatterMatch[0].length).trim();

  // Extract and clean title
  const titleMatch = frontmatter.match(/title:\s*(.+)/);
  const originalTitle = titleMatch ? titleMatch[1].trim() : fileName;
  const cleanTitle = originalTitle
    .replace(/\s*\(unified\)\s*/gi, "")
    .replace(/"/g, "");

  // Create component directory
  await fs.mkdir(componentDir, { recursive: true });

  // Create index.mdx (redirect page)
  const indexContent = `---
title: ${cleanTitle}
description: Redirects to the default Base UI documentation
redirect: /docs/${fileName}/base
---

This page redirects to the Base UI documentation.
`;

  // Create base.mdx
  const baseFrontmatter = frontmatter
    .replace(/title:\s*.+/, `title: ${cleanTitle} (Base UI)`)
    .replace(/\n\s*redirect:.+/g, "");

  const baseContent = `---
${baseFrontmatter.trim()}
library: base
---

${body}
`;

  // Create radix.mdx
  const radixFrontmatter = frontmatter
    .replace(/title:\s*.+/, `title: ${cleanTitle} (Radix UI)`)
    .replace(/\n\s*redirect:.+/g, "");

  const radixContent = `---
${radixFrontmatter.trim()}
library: radix
---

${body}
`;

  // Write all files
  await fs.writeFile(path.join(componentDir, "index.mdx"), indexContent);
  await fs.writeFile(path.join(componentDir, "base.mdx"), baseContent);
  await fs.writeFile(path.join(componentDir, "radix.mdx"), radixContent);

  // Backup original
  await fs.rename(filePath, `${filePath}.bak`);

  console.log(`✓ Migrated: ${fileName}`);
}

async function main() {
  console.log("Starting migration of docs to library folders...\n");

  const files = await fs.readdir(COMPONENTS_DIR);
  const mdxFiles = files.filter(
    (f) => f.endsWith(".mdx") && !f.endsWith(".bak"),
  );

  console.log(`Found ${mdxFiles.length} component MDX files\n`);

  let migrated = 0;
  let skipped = 0;

  for (const file of mdxFiles) {
    const filePath = path.join(COMPONENTS_DIR, file);
    const fileStat = await fs.stat(filePath);

    if (fileStat.isDirectory()) {
      skipped++;
      continue;
    }

    try {
      await migrateComponent(filePath);
      migrated++;
    } catch (error) {
      console.error(`✗ Error migrating ${file}:`, error.message);
    }
  }

  console.log(`\n✓ Migration complete!`);
  console.log(`  - Migrated: ${migrated}`);
  console.log(`  - Skipped: ${skipped}`);
}

main().catch(console.error);

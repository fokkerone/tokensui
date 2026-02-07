#!/usr/bin/env node
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const COMPONENTS_DIR = path.join(rootDir, "content", "docs", "(components)");

async function fixComponent(componentDir) {
  const componentName = path.basename(componentDir);
  const indexPath = path.join(componentDir, "index.mdx");
  const basePath = path.join(componentDir, "base.mdx");

  try {
    await fs.access(basePath);
  } catch {
    console.log("Skipping " + componentName + ": No base.mdx");
    return false;
  }

  const baseContent = await fs.readFile(basePath, "utf-8");
  const fixedContent = baseContent
    .replace(/title:\\s*(.+?)\\s*\\(Base UI\\)/g, "title: $1")
    .replace(/\\nlibrary:\\s*base\\n/g, "\\n");

  await fs.writeFile(indexPath, fixedContent);
  await fs.unlink(basePath);

  console.log("Fixed: " + componentName);
  return true;
}

async function main() {
  console.log("Fixing migration...\\n");
  const entries = await fs.readdir(COMPONENTS_DIR, { withFileTypes: true });
  const dirs = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  console.log("Found " + dirs.length + " component dirs\\n");
  let fixed = 0, skipped = 0;
  for (const dir of dirs) {
    const p = path.join(COMPONENTS_DIR, dir);
    try {
      if (await fixComponent(p)) fixed++;
      else skipped++;
    } catch (e) {
      console.error("Error " + dir + ":", e.message);
    }
  }
  console.log("\\nDone! Fixed: " + fixed + ", Skipped: " + skipped);
}

main().catch(console.error);

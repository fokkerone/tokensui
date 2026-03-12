import fs from "fs/promises";
import path from "path";

const PUBLIC_R_DIR = path.resolve(process.cwd(), "public/r");

async function fixRegistryTargets() {
  console.log("Fixing registry targets...");

  const files = await fs.readdir(PUBLIC_R_DIR);
  const jsonFiles = files.filter(
    (f) => f.endsWith(".json") && f !== "registry.json",
  );

  for (const file of jsonFiles) {
    const filePath = path.join(PUBLIC_R_DIR, file);
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);

    if (!data.files || !Array.isArray(data.files)) {
      continue;
    }

    let modified = false;

    // Fix registryDependencies: Remove .json extension if present
    if (data.registryDependencies && Array.isArray(data.registryDependencies)) {
      const originalDeps = [...data.registryDependencies];
      data.registryDependencies = data.registryDependencies.map((dep) => {
        if (typeof dep === "string" && dep.endsWith(".json")) {
          return dep.replace(/\.json$/, "");
        }
        return dep;
      });

      // Check if any deps were modified
      if (
        JSON.stringify(originalDeps) !==
        JSON.stringify(data.registryDependencies)
      ) {
        modified = true;
        console.log(`  Fixed registryDependencies in: ${file}`);
      }
    }

    for (const fileEntry of data.files) {
      const filePath = fileEntry.path;

      // Extract folder type from path: registry/default/{folder}/...
      const match = filePath.match(
        /^registry\/default\/(ui|blocks|components|hooks|lib)\/(.*)/,
      );

      if (!match) {
        continue;
      }

      const [, folder, relativePath] = match;

      // Set target based on folder type
      if (folder === "ui") {
        // UI components: components/ui/{relativePath}
        // SPECIAL CASE: radix.tsx and base.tsx should always map to index.tsx
        let targetPath = relativePath;

        // Check if the file is radix.tsx or base.tsx
        if (
          targetPath.endsWith("/radix.tsx") ||
          targetPath.endsWith("/base.tsx")
        ) {
          // Replace radix.tsx or base.tsx with index.tsx
          targetPath = targetPath.replace(/\/(radix|base)\.tsx$/, "/index.tsx");
          console.log(`  Mapping ${relativePath} → ${targetPath}`);
        }

        const newTarget = `components/ui/${targetPath}`;

        // Only mark as modified if target actually changed
        if (fileEntry.target !== newTarget) {
          fileEntry.target = newTarget;
          modified = true;
        }
      } else if (folder === "blocks") {
        // Blocks: components/blocks/{relativePath}
        const newTarget = `components/blocks/${relativePath}`;

        // Only mark as modified if target actually changed
        if (fileEntry.target !== newTarget) {
          fileEntry.target = newTarget;
          modified = true;
        }
      } else if (!fileEntry.target) {
        // For components, hooks, lib - set empty target if missing
        fileEntry.target = "";
        modified = true;
      }
    }

    if (modified) {
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf8");
      console.log(`Fixed targets in: ${file}`);
    }
  }

  console.log("Registry targets fixed successfully.");
}

fixRegistryTargets().catch(console.error);

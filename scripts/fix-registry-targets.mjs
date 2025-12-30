import fs from 'fs/promises';
import path from 'path';

const PUBLIC_R_DIR = path.resolve(process.cwd(), 'public/r');

async function fixRegistryTargets() {
  console.log('Fixing registry targets...');

  const files = await fs.readdir(PUBLIC_R_DIR);
  const jsonFiles = files.filter((f) => f.endsWith('.json') && f !== 'registry.json');

  for (const file of jsonFiles) {
    const filePath = path.join(PUBLIC_R_DIR, file);
    const content = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(content);

    if (!data.files || !Array.isArray(data.files)) {
      continue;
    }

    let modified = false;

    for (const fileEntry of data.files) {
      // Skip if target is already set and not empty
      if (fileEntry.target && fileEntry.target !== '') {
        continue;
      }

      const filePath = fileEntry.path;

      // Extract folder type from path: registry/default/{folder}/...
      const match = filePath.match(/^registry\/default\/(ui|blocks|components|hooks|lib)\/(.*)/);

      if (!match) {
        continue;
      }

      const [, folder, relativePath] = match;

      // Set target based on folder type
      if (folder === 'ui') {
        // UI components: components/ui/{relativePath}
        fileEntry.target = `components/ui/${relativePath}`;
        modified = true;
      } else if (folder === 'blocks') {
        // Blocks: components/blocks/{relativePath}
        fileEntry.target = `components/blocks/${relativePath}`;
        modified = true;
      }
      // For components, hooks, lib - no target needed (empty string is fine)
    }

    if (modified) {
      await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
      console.log(`Fixed targets in: ${file}`);
    }
  }

  console.log('Registry targets fixed successfully.');
}

fixRegistryTargets().catch(console.error);

import fs from 'fs/promises';
import path from 'path';
import { codeToHtml } from 'shiki';

// Paths configuration
const sourcePath = path.resolve('./registry/default/ui');
const cachePath = path.join(process.cwd(), 'registry', '.cache', 'default', 'ui');

// Ensure the cache directory exists
async function ensureCacheDir() {
  try {
    await fs.mkdir(cachePath, { recursive: true });
    console.log('Cache directory ensured at:', cachePath);
  } catch (error) {
    console.error('Failed to create cache directory:', error);
    throw error;
  }
}

// Process a component directory and cache all its files
async function processComponentDirectory(componentPath, componentName) {
  const componentCacheFile = path.join(cachePath, `${componentName}.json`);
  const cacheData = {};

  try {
    const entries = await fs.readdir(componentPath, { withFileTypes: true });

    for (const entry of entries) {
      if (
        !entry.isFile() ||
        (!entry.name.endsWith('.tsx') && !entry.name.endsWith('.ts') && !entry.name.endsWith('.css'))
      ) {
        continue;
      }

      const filePath = path.join(componentPath, entry.name);
      const fileExtension = path.extname(entry.name).slice(1);
      const fileName = path.basename(entry.name, `.${fileExtension}`);

      console.log(`  Processing: ${componentName}/${entry.name}`);

      try {
        const rawCode = await fs.readFile(filePath, 'utf-8');
        const code = rawCode
          .replaceAll('@/registry/default/ui/', '@/components/ui/')
          .replaceAll('@/registry/default/hooks/', '@/hooks/')
          .replaceAll('@/registry/default/lib/', '@/lib/');

        const highlightedCode = await codeToHtml(code, {
          lang: fileExtension === 'css' ? 'css' : fileExtension,
          theme: 'github-dark-default',
          transformers: [
            {
              code(node) {
                node.properties['data-line-numbers'] = '';
              },
            },
          ],
        });

        // Store with the actual filename as key (without extension)
        cacheData[fileName] = {
          code,
          highlightedCode,
          fileName: entry.name,
          filePath: path.relative(process.cwd(), filePath),
          timestamp: new Date().toISOString(),
        };
      } catch (error) {
        console.error(`  Failed to process ${entry.name}:`, error.message);
      }
    }

    // Write the cache file
    if (Object.keys(cacheData).length > 0) {
      await fs.writeFile(componentCacheFile, JSON.stringify(cacheData, null, 2), 'utf-8');
      console.log(`✓ Cached: ${componentName} (${Object.keys(cacheData).length} files)`);
    }
  } catch (error) {
    console.error(`Error processing component ${componentName}:`, error);
  }
}

// Main function to generate caches for all component directories
async function generateComponentCaches() {
  try {
    console.log('Starting UI component cache generation...');
    await ensureCacheDir();

    const entries = await fs.readdir(sourcePath, { withFileTypes: true });
    console.log(`Found ${entries.length} entries in ${sourcePath}\n`);

    let componentCount = 0;
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const componentPath = path.join(sourcePath, entry.name);
        await processComponentDirectory(componentPath, entry.name);
        componentCount++;
      }
    }

    console.log(`\n✅ All ${componentCount} components cached successfully.`);
    console.log(`📁 Cache location: ${cachePath}`);
  } catch (error) {
    console.error('Failed to generate component caches:', error);
    process.exit(1);
  }
}

// Run the script
generateComponentCaches();

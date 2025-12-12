#!/usr/bin/env node

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REGISTRY_DIR = path.resolve(__dirname, '../public/r');

// Type mapping based on path patterns
const TYPE_RULES = {
  'registry:ui': /\/ui\//,
  'registry:component': /\/components\//,
  'registry:lib': /\/lib\//,
  'registry:hook': /\/hooks\//,
  'registry:block': /\/blocks\//,
};

let hasErrors = false;
let totalFiles = 0;
let totalValidated = 0;

/**
 * Validates that the file type matches its path
 */
function validateFileType(filePath, fileType, registryFileName) {
  for (const [expectedType, pattern] of Object.entries(TYPE_RULES)) {
    if (pattern.test(filePath)) {
      if (fileType !== expectedType) {
        console.error(`❌ Error in ${registryFileName}:`);
        console.error(`   Path: ${filePath}`);
        console.error(`   Expected type: ${expectedType}`);
        console.error(`   Actual type: ${fileType}`);
        console.error('');
        return false;
      }
      return true;
    }
  }

  // If no pattern matches, skip validation (e.g., for examples, docs, etc.)
  return true;
}

/**
 * Validates a single registry JSON file
 */
async function validateRegistryFile(filePath) {
  const fileName = path.basename(filePath);

  try {
    const content = await fs.readFile(filePath, 'utf-8');
    const registry = JSON.parse(content);

    if (!registry.files || !Array.isArray(registry.files)) {
      // Skip files without a files array
      return true;
    }

    let fileValid = true;

    for (const file of registry.files) {
      if (file.path && file.type) {
        totalValidated++;
        const isValid = validateFileType(file.path, file.type, fileName);
        if (!isValid) {
          fileValid = false;
          hasErrors = true;
        }
      }
    }

    return fileValid;
  } catch (error) {
    console.error(`❌ Failed to parse ${fileName}: ${error.message}`);
    hasErrors = true;
    return false;
  }
}

/**
 * Main validation function
 */
async function validateRegistry() {
  console.log('🔍 Validating registry files...\n');

  try {
    const files = await fs.readdir(REGISTRY_DIR);
    const jsonFiles = files.filter(f => f.endsWith('.json'));
    totalFiles = jsonFiles.length;

    console.log(`Found ${totalFiles} registry files\n`);

    for (const file of jsonFiles) {
      const filePath = path.join(REGISTRY_DIR, file);
      await validateRegistryFile(filePath);
    }

    console.log('─'.repeat(60));
    console.log(`\n✅ Validation complete!`);
    console.log(`   Total files: ${totalFiles}`);
    console.log(`   Files validated: ${totalValidated}`);

    if (hasErrors) {
      console.log('\n❌ Validation failed with errors');
      process.exit(1);
    } else {
      console.log('\n✨ All registry files are valid!');
      process.exit(0);
    }
  } catch (error) {
    console.error(`❌ Error reading registry directory: ${error.message}`);
    process.exit(1);
  }
}

// Run validation
validateRegistry();

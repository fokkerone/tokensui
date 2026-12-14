import fs from "fs/promises";
import path from "path";

const REGISTRY = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "toui",
  homepage: "https://toui.dev",
  items: [],
};

const REGISTRY_URL = process.env.NEXT_PUBLIC_SHADCN_REGISTRY_URL || "@toui";

// List of dependencies to skip from being added to the dependencies array
const SKIP_DEPENDENCIES = [
  "react",
  "react-dom",
  "next",
  "lucide-react",
  "class-variance-authority",
];

const REGISTRY_ROOT = path.resolve(process.cwd(), "registry/default");
const OUTPUT_FILE = path.resolve(process.cwd(), "registry.json");
const OUTPUT_PUBLIC_FILE = path.resolve(
  process.cwd(),
  "public/r/registry.json",
);

const FOLDER_TYPE_MAP = {
  blocks: "registry:block",
  components: "registry:component",
  hooks: "registry:hook",
  lib: "registry:lib",
  ui: "registry:ui",
};

const DEPENDENCIES_VERSION_MAP = {
  cmdk: "cmdk@1.1.1",
  recharts: "recharts@2.15.1",
};

const REGISTRY_DEPENDENCIES = {
  ui: {
    "data-grid": [
      `${REGISTRY_URL}/data-grid-column-filter`,
      `${REGISTRY_URL}/data-grid-column-header`,
      `${REGISTRY_URL}/data-grid-column-visibility`,
      `${REGISTRY_URL}/data-grid-pagination`,
      `${REGISTRY_URL}/data-grid-table-dnd`,
      `${REGISTRY_URL}/data-grid-table-dnd-rows`,
      `${REGISTRY_URL}/data-grid-table`,
    ],
    // Add other components as needed
  },
  // Add other types as needed
};

async function getFilesRecursive(dir, base = "") {
  const dirents = await fs.readdir(dir, { withFileTypes: true });
  let files = [];
  for (const dirent of dirents) {
    const res = path.join(dir, dirent.name);
    const rel = path.join(base, dirent.name);
    console.log("{Using} registry URL:", REGISTRY_URL);

    if (dirent.isDirectory()) {
      files = files.concat(await getFilesRecursive(res, rel));
    } else if (dirent.isFile()) {
      // Skip Storybook files completely
      if (
        dirent.name.endsWith(".stories.tsx") ||
        dirent.name.endsWith(".stories.ts")
      ) {
        console.log(`[SKIP] Storybook file: ${rel}`);
        continue;
      }

      // Only include TypeScript files
      if (dirent.name.endsWith(".ts") || dirent.name.endsWith(".tsx")) {
        files.push(rel);
      }
    }
  }
  return files;
}

// Token foundation: the global token layer every component reads
// (semantic colours, palettes, --components-* scales, --border-width, sidebar colours).
// shadcn merges cssVars into the user's globals.css and keeps existing values.
const readVars = (css, selector) => {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) return {};
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries(
    [...body.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map((m) => [m[1], m[2].trim()]),
  );
};

async function buildTokensItem() {
  const out = path.resolve(process.cwd(), "tokens/output");
  const tokens = await fs.readFile(path.join(out, "tokens.css"), "utf8");
  const theme = await fs.readFile(path.join(out, "tokens.theme.css"), "utf8");
  return {
    name: "tokens",
    type: "registry:theme",
    title: "Token UI design tokens",
    description:
      "Global design tokens of Token UI: semantic colours (light and dark), palettes, component scales, radii, typography and shadows. Every Token UI component depends on it.",
    files: [],
    cssVars: {
      theme: { ...readVars(theme, "@theme inline"), ...readVars(theme, "@theme") },
      light: readVars(tokens, ":root"),
      dark: readVars(tokens, ".dark"),
    },
  };
}

async function buildRegistry() {
  const items = [await buildTokensItem()];
  // Read package.json dependencies
  const pkgJsonPath = path.resolve(process.cwd(), "package.json");
  const pkgJson = JSON.parse(await fs.readFile(pkgJsonPath, "utf8"));
  const thirdPartyDeps = pkgJson.dependencies
    ? Object.keys(pkgJson.dependencies)
    : [];

  // Map um UI-Komponenten und ihre CSS-Dateien zu speichern
  const uiComponentCssMap = new Map();

  // Helper to extract 3rd-party deps from file content
  function extractThirdPartyDepsFromContent(content) {
    const importRegex = /import\s+[^'";]+['"]([^'";]+)['"]/g;
    const requireRegex = /require\(['"]([^'"]+)['"]\)/g;
    const deps = new Set();
    let match;
    while ((match = importRegex.exec(content))) {
      const dep = match[1];
      // Only consider top-level packages, not relative or aliased imports
      if (!dep.startsWith(".") && !dep.startsWith("@/")) {
        // For scoped packages, keep scope/name only
        const base = dep.startsWith("@")
          ? dep.split("/").slice(0, 2).join("/")
          : dep.split("/")[0];
        if (thirdPartyDeps.includes(base)) deps.add(base);
      }
    }
    while ((match = requireRegex.exec(content))) {
      const dep = match[1];
      if (!dep.startsWith(".") && !dep.startsWith("@/")) {
        const base = dep.startsWith("@")
          ? dep.split("/").slice(0, 2).join("/")
          : dep.split("/")[0];
        if (thirdPartyDeps.includes(base)) deps.add(base);
      }
    }
    return Array.from(deps);
  }

  for (const [folder, type] of Object.entries(FOLDER_TYPE_MAP)) {
    const absFolder = path.join(REGISTRY_ROOT, folder);
    console.log("type:", type);
    try {
      const files = await getFilesRecursive(absFolder);
      for (const file of files) {
        const parts = file
          .split(path.sep)
          .map((p) => p.replace(/\.[^/.]+$/, ""));

        // Änderung 1: Wenn letzter Teil "index" ist, verwende den Ordnernamen
        let name;
        if (type === "registry:block") {
          // Für Blöcke: Wenn die Datei index heißt, verwende den Ordnernamen
          if (parts[parts.length - 1] === "index") {
            // Verwende den vorherigen Teil als Name (Ordnername)
            name = parts.length > 1 ? parts[parts.length - 2] : "index";
          } else {
            name = parts[parts.length - 1];
          }
        } else if (type === "registry:component" && parts.length >= 2) {
          // Für Komponenten-Beispiele: {folder}-base-{file} für nicht-Radix-Ordner
          // z.B. tree/default → tree-base-default
          //      tree-radix/default → tree-radix-default (kein "base")
          const filteredParts =
            parts[parts.length - 1] === "index" ? parts.slice(0, -1) : parts;
          const folderName = filteredParts[0];
          const isRadix = folderName.endsWith("-radix");
          if (isRadix) {
            name = filteredParts.join("-");
          } else {
            name = `${folderName}-base-${filteredParts.slice(1).join("-")}`;
          }
        } else {
          // Entferne "index" am Ende, wenn vorhanden
          const filteredParts =
            parts[parts.length - 1] === "index" ? parts.slice(0, -1) : parts;
          name = filteredParts.join("-");
        }

        const relPath = `registry/default/${folder}/${file.replace(/\\/g, "/")}`;
        // Read file content and extract 3rd-party deps

        const absFilePath = path.join(absFolder, file);
        let fileContent = "";
        try {
          fileContent = await fs.readFile(absFilePath, "utf8");
        } catch (err) {
          console.log("Failed to read file:", absFilePath, err);
        }
        let deps = extractThirdPartyDepsFromContent(fileContent);
        // Filter out skipped dependencies
        deps = deps.filter((dep) => !SKIP_DEPENDENCIES.includes(dep));
        console.log(`[DEBUG] File: ${absFilePath}`);
        // console.log(`[DEBUG] Detected dependencies:`, deps);
        // console.log(`[ENVNECNVENV]- ENV`, REGISTRY_URL);
        // Scan for registry UI and component imports
        const uiImportRegex =
          /['"]@\/registry\/default\/ui\/([\w/-]+)(?:\/(?:index|base|radix))?['"]/g;
        const compImportRegex =
          /['"]@\/registry\/default\/components\/([\w/-]+)(?:\.tsx)?['"]/g;
        const uiMatches = Array.from(fileContent.matchAll(uiImportRegex));
        const compMatches = Array.from(fileContent.matchAll(compImportRegex));
        const uiDeps = [
          ...new Set(
            uiMatches.map((m) => `${REGISTRY_URL}/${m[1].replace(/\//g, "-")}`),
          ),
        ];
        const compDeps = [
          ...new Set(
            compMatches.map((m) => {
              // Remove subfolders, map e.g. data-grid/table-dnd to data-grid-table-dnd
              const depName = m[1].replace(/\//g, "-");
              return `${REGISTRY_URL}/${depName}`;
            }),
          ),
        ];
        // Merge all registry deps (UI + component)
        const allRegistryDeps = [...new Set([...uiDeps, ...compDeps])];

        // Berechne das target für die Hauptdatei basierend auf dem Ordnertyp
        let mainFileTarget = "";
        // const fileDir = path.dirname(file);
        // const fileName = path.basename(file);

        if (folder === "ui") {
          // Für UI-Komponenten: components/ui/{component-name}/{file}
          // Extrahiere den Komponentennamen (erster Ordner im Pfad)
          // const componentName = parts[0];
          // Erstelle den vollständigen Pfad relativ zum components/ui Ordner
          mainFileTarget = `components/ui/${file.replace(/\\/g, "/")}`;
        } else if (folder === "blocks") {
          // Für Blöcke: components/blocks/{block-name}/{file}
          mainFileTarget = `components/blocks/${file.replace(/\\/g, "/")}`;
        }
        // Für andere Ordner (components, hooks, lib) kein target (leerer String)

        const item = {
          name,
          type,
          dependencies: deps.map((dep) => DEPENDENCIES_VERSION_MAP[dep] || dep),
          files: [
            {
              path: relPath,
              type,
              ...(mainFileTarget && { target: mainFileTarget }),
            },
          ],
        };

        // Änderung 2 & 3: Suche nach module.css Dateien im gleichen Ordner
        // Prüfe auf .module.css Import im Code
        const cssImportRegex =
          /import\s+\w+\s+from\s+['"]\.\/([^'"]+\.module\.css)['"]/g;
        const cssMatches = Array.from(fileContent.matchAll(cssImportRegex));

        // Global für ALLE Ordner (ui, components, blocks, etc.)
        if (cssMatches.length > 0) {
          // Wenn die Datei in einem Unterordner ist (z.B. button/radix.tsx)
          const fileDir = path.dirname(file);

          for (const match of cssMatches) {
            const cssFileName = match[1];
            const cssAbsPath = path.join(absFolder, fileDir, cssFileName);
            const cssRelPath =
              `registry/default/${folder}/${fileDir}/${cssFileName}`.replace(
                /\\/g,
                "/",
              );

            // Überprüfe, ob die CSS-Datei existiert
            try {
              await fs.access(cssAbsPath);

              // Berechne das target basierend auf dem Ordnertyp
              let cssTarget = "";
              if (folder === "ui") {
                // Für UI-Komponenten: components/ui/{component-name}/{file}
                cssTarget = `components/ui/${fileDir}/${cssFileName}`;
              } else if (folder === "blocks") {
                // Für Blöcke: components/blocks/{block-name}/{file}
                cssTarget = `components/blocks/${fileDir}/${cssFileName}`;
              } else {
                // Für andere Ordner (components): components/{folder}/{fileDir}/{file}
                cssTarget = `components/${folder}/${fileDir}/${cssFileName}`;
              }

              item.files.push({
                path: cssRelPath,
                type: "registry:ui",
                target: cssTarget,
              });

              // composes: x from "./other.module.css" → Datei mitliefern
              const cssContent = await fs.readFile(cssAbsPath, "utf8");
              const composesRegex =
                /composes:[^;]*\sfrom\s+['"]\.\/([^'"]+\.module\.css)['"]/g;
              for (const cm of cssContent.matchAll(composesRegex)) {
                const composedName = cm[1];
                if (item.files.some((f) => f.path.endsWith(`/${composedName}`)))
                  continue;
                const composedAbs = path.join(absFolder, fileDir, composedName);
                try {
                  await fs.access(composedAbs);
                  item.files.push({
                    path: `registry/default/${folder}/${fileDir}/${composedName}`,
                    type: "registry:ui",
                    target: cssTarget.replace(cssFileName, composedName),
                  });
                } catch {
                  console.log(`[DEBUG] composed CSS not found: ${composedAbs}`);
                }
              }
              console.log(
                `[DEBUG] CSS file added: ${cssRelPath} -> type: registry:ui, target: ${cssTarget}`,
              );
            } catch (err) {
              console.log(`[DEBUG] CSS file not found: ${cssAbsPath} ${err}`);
            }
          }
        }

        // Speichere CSS-Dateien für UI-Komponenten in der Map
        if (folder === "ui" && cssMatches.length > 0) {
          const cssFiles = item.files.filter((f) => f.path.endsWith(".css"));
          if (cssFiles.length > 0) {
            uiComponentCssMap.set(name, cssFiles);
            console.log(
              `[DEBUG] Stored CSS for UI component "${name}":`,
              cssFiles.map((f) => f.path),
            );
          }
        }

        // Relative Geschwister-Imports (./variants) → eigenes Registry-Item
        const siblingDeps = [];
        if (folder === "ui") {
          const dirParts = path.dirname(file).split(path.sep).filter((p) => p !== ".");
          const relRegex = /from\s+['"]\.\/([\w-]+)['"]/g;
          for (const m of fileContent.matchAll(relRegex)) {
            const exists = await Promise.all(
              [".ts", ".tsx"].map((ext) =>
                fs.access(path.join(absFolder, ...dirParts, m[1] + ext)).then(() => true, () => false),
              ),
            );
            if (exists.some(Boolean))
              siblingDeps.push(`${REGISTRY_URL}/${[...dirParts, m[1]].join("-")}`);
          }
        }

        // Assign registryDependencies dynamically from REGISTRY_DEPENDENCIES
        const registryDeps = REGISTRY_DEPENDENCIES[folder]?.[name];
        if (registryDeps) {
          item.registryDependencies = registryDeps;
        } else if (allRegistryDeps.length > 0) {
          item.registryDependencies = allRegistryDeps;
        } else if (type === "registry:component") {
          item.registryDependencies = [];
        }
        if (siblingDeps.length > 0) {
          item.registryDependencies = [
            ...new Set([...(item.registryDependencies ?? []), ...siblingDeps]),
          ];
        }
        if (folder === "ui") {
          item.registryDependencies = [
            ...new Set([`${REGISTRY_URL}/tokens`, ...(item.registryDependencies ?? [])]),
          ];
        }

        // Für Blöcke: Durchsuche auch Unterordner nach zusätzlichen Dateien und UI-Imports
        if (folder === "blocks") {
          const blockDir = path.join(absFolder, path.dirname(file));
          try {
            // Finde alle .tsx/.ts Dateien im Block-Ordner und Unterordnern
            const blockFiles = await getFilesRecursive(
              blockDir,
              path.dirname(file),
            );

            // Sammle alle UI-Dependencies aus allen Dateien
            const allBlockUiDeps = new Set();

            for (const blockFile of blockFiles) {
              try {
                const blockFilePath = path.join(absFolder, blockFile);
                const blockFileContent = await fs.readFile(
                  blockFilePath,
                  "utf8",
                );
                const uiMatches = Array.from(
                  blockFileContent.matchAll(uiImportRegex),
                );

                uiMatches.forEach((m) => {
                  const depName = m[1].replace(/\//g, "-");
                  allBlockUiDeps.add(`${REGISTRY_URL}/${depName}`);
                });
              } catch (err) {
                console.error(`[DEBUG] Error reading block file: ${err}`);
              }
            }

            // Füge die gefundenen UI-Dependencies hinzu
            if (allBlockUiDeps.size > 0) {
              const existingDeps = item.registryDependencies || [];
              item.registryDependencies = [
                ...new Set([...existingDeps, ...Array.from(allBlockUiDeps)]),
              ];
              console.log(
                `[DEBUG] Block "${name}" has ${allBlockUiDeps.size} UI dependencies:`,
                Array.from(allBlockUiDeps),
              );
            }
          } catch (err) {
            console.error(`[DEBUG] Error reading block files: ${err}`);
          }
        }

        items.push(item);
      }
    } catch (e) {
      console.error(e);
      // skip if folder doesn't exist
    }
  }

  // Zweiter Durchlauf: Füge CSS-Dateien von importierten UI-Komponenten hinzu
  console.log(
    "[DEBUG] Second pass: Adding CSS files from imported UI components...",
  );
  for (const item of items) {
    // Prüfe auf UI-Imports in dieser Komponente
    const uiImportRegex = /['"]@\/registry\/default\/ui\/([\w-]+)['"]/g;

    // Lese die Datei nochmal um UI-Imports zu finden
    const mainFile = item.files?.[0];
    if (mainFile && mainFile.path) {
      try {
        const absPath = path.join(process.cwd(), mainFile.path);
        const content = await fs.readFile(absPath, "utf8");
        const uiMatches = Array.from(content.matchAll(uiImportRegex));

        if (uiMatches.length > 0) {
          const importedUiComponents = [...new Set(uiMatches.map((m) => m[1]))];
          console.log(
            `[DEBUG] Component "${item.name}" imports UI components:`,
            importedUiComponents,
          );

          for (const uiCompName of importedUiComponents) {
            const cssFiles = uiComponentCssMap.get(uiCompName);
            if (cssFiles && cssFiles.length > 0) {
              // Füge CSS-Dateien hinzu, wenn sie noch nicht vorhanden sind
              for (const cssFile of cssFiles) {
                const alreadyExists = item.files.some(
                  (f) => f.path === cssFile.path,
                );
                if (!alreadyExists) {
                  item.files.push(cssFile);
                  console.log(
                    `[DEBUG] Added CSS from "${uiCompName}" to "${item.name}":`,
                    cssFile.path,
                  );
                }
              }
            }
          }
        }
      } catch (err) {
        console.error(`[DEBUG] Error reading file: ${err}`);
      }
    }
  }

  // --- Merge static REGISTRY.items into generated items before writing ---
  // Build a lookup map from REGISTRY.items by name|type
  const registryStaticMap = new Map();
  for (const entry of REGISTRY.items) {
    registryStaticMap.set(`${entry.name}|${entry.type}`, entry);
  }
  // Merge static fields into dynamic items
  const mergedItems = items.map((item) => {
    const key = `${item.name}|${item.type}`;
    const staticEntry = registryStaticMap.get(key);
    if (staticEntry) {
      return {
        ...staticEntry,
        ...item,
        cssVars:
          staticEntry.cssVars || item.cssVars
            ? { ...(staticEntry.cssVars || {}), ...(item.cssVars || {}) }
            : undefined,
        css:
          staticEntry.css || item.css
            ? { ...(staticEntry.css || {}), ...(item.css || {}) }
            : undefined,
      };
    }
    return item;
  });
  // Write merged registry
  const registryData = {
    ...REGISTRY,
    items: mergedItems,
  };

  await fs.writeFile(OUTPUT_FILE, JSON.stringify(registryData, null, 2));
  console.log(`Registry written to ${OUTPUT_FILE}`);

  // Also write to public directory (ensure dir exists)
  await fs.mkdir(path.dirname(OUTPUT_PUBLIC_FILE), { recursive: true });
  await fs.writeFile(OUTPUT_PUBLIC_FILE, JSON.stringify(registryData, null, 2));
  console.log(`Registry written to ${OUTPUT_PUBLIC_FILE}`);
}

buildRegistry();

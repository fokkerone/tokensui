import { ComponentCode, ComponentExamples } from "@/config/types";

export async function resolveComponent(
  name: string,
): Promise<ComponentExamples> {
  const result: ComponentExamples = {};

  try {
    const cacheData = await import(
      `@/registry/.cache/default/components/${name}.json`,
      {
        assert: { type: "json" },
      }
    );

    // Extract data from module object and create a plain object
    return JSON.parse(
      JSON.stringify(cacheData.default || cacheData),
    ) as ComponentExamples;
  } catch (error: unknown) {
    const err = error as NodeJS.ErrnoException;
    if (err.code === "MODULE_NOT_FOUND") {
      console.warn(`No examples found for component "${name}".`);
    } else {
      console.warn(`Error resolving examples for component "${name}":`, err);
    }
  }

  return result;
}

export async function resolveCode(name: string): Promise<ComponentCode> {
  // Mapping of components to their related components
  const relatedComponentsMap: Record<string, string[]> = {
    "data-grid": [
      "data-grid-column-filter",
      "data-grid-column-header",
      "data-grid-column-visibility",
      "data-grid-pagination",
      "data-grid-table-dnd-rows",
      "data-grid-table-dnd",
      "data-grid-table",
    ],
    slider: ["use-slider-input"],
  };

  const result: ComponentCode = {};

  console.log(`Resolving code for component "${name}"...`);

  // Determine the cache file name to load
  // Radix components (e.g., "dialog-radix") share the parent's UI cache file ("dialog.json")
  const isRadix = name.endsWith("-radix");
  const cacheFileName = isRadix ? name.slice(0, -6) : name;

  try {
    // Load the main component code
    const cacheData = await import(
      `@/registry/.cache/default/ui/${cacheFileName}.json`,
      {
        assert: { type: "json" },
      }
    );

    // Merge the main component data into the result
    // Use .default since dynamic import returns a module object
    // Extract plain object from module
    const plainData = JSON.parse(
      JSON.stringify(cacheData.default || cacheData),
    );
    Object.assign(result, plainData);

    // Check if the component has related components in the map
    const relatedComponents = relatedComponentsMap[name.toLowerCase()];
    if (relatedComponents) {
      for (const component of relatedComponents) {
        try {
          const relatedCacheData = await import(
            `@/registry/.cache/default/ui/${component}.json`,
            {
              assert: { type: "json" },
            }
          );
          // Extract plain object from module
          const plainRelatedData = JSON.parse(
            JSON.stringify(relatedCacheData.default || relatedCacheData),
          );
          Object.assign(result, plainRelatedData);
        } catch (error: unknown) {
          const err = error as NodeJS.ErrnoException;
          if (err.code === "MODULE_NOT_FOUND") {
            console.warn(`No code found for related component "${component}".`);
          } else {
            console.warn(
              `Error resolving related component "${component}":`,
              err,
            );
          }
        }
      }
    }

    return result;
  } catch (error: unknown) {
    const err = error as NodeJS.ErrnoException;
    if (err.code === "MODULE_NOT_FOUND") {
      console.warn(`No code found for component "${name}".`);
    } else {
      console.warn(`Error resolving component "${name}":`, err);
    }
    return result; // Return empty result on failure
  }
}

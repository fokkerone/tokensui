"use client";

import {
  Filters,
  type Filter,
  type FilterFieldConfig,
} from "@/registry/default/ui/filters";

const TOKEN_GROUPS = [
  "colors",
  "spacing",
  "sizes",
  "breakpoints",
  "typography",
  "shadows",
  "motion",
  "effects",
  "palette",
];

const TOKEN_TYPES = [
  "color",
  "dimension",
  "string",
  "number",
  "shadow",
  "cubic-bezier",
  "duration",
  "font-family",
  "font-weight",
  "font-size",
];

const FIELDS: FilterFieldConfig[] = [
  {
    key: "group",
    label: "Kategorie",
    type: "multiselect",
    options: TOKEN_GROUPS.map((g) => ({ label: g, value: g })),
  },
  {
    key: "type",
    label: "Typ",
    type: "multiselect",
    options: TOKEN_TYPES.map((t) => ({ label: t, value: t })),
  },
  {
    key: "cssVar",
    label: "CSS Variable",
    type: "text",
  },
  {
    key: "value",
    label: "Value",
    type: "text",
  },
  {
    key: "hasDark",
    label: "Hat Dark Mode",
    type: "boolean",
  },
];

interface TokensFilterBarProps {
  filters: Filter[];
  onChange: (filters: Filter[]) => void;
}

export function TokensFilterBar({ filters, onChange }: TokensFilterBarProps) {
  return (
    <Filters
      filters={filters}
      fields={FIELDS}
      onChange={onChange}
      size="sm"
      addButtonText="Add filter"
      i18n={{
        addFilter: "Add filter",
        searchFields: "Search fields...",
        noFieldsFound: "Kein Feld gefunden.",
        noResultsFound: "Keine Ergebnisse.",
        select: "Select...",
        true: "Ja",
        false: "Nein",
        addFilterTitle: "Add filter",
      }}
    />
  );
}

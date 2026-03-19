export interface TokenEntry {
  cssVar: string;
  type: string;
  value: string;
  darkValue?: string;
  group: string;
  // palette-specific
  scale?: string;
  step?: string;
  // runtime
  isModified?: boolean;
  isDeleted?: boolean;
  /** Overridden display name (stored cssVar key stays unchanged) */
  displayName?: string;
}

export interface TokenOverride {
  value?: string;
  darkValue?: string;
  /** Renamed cssVar label */
  newCssVar?: string;
  deleted?: boolean;
}

export type TokenOverrides = Record<string, TokenOverride>;

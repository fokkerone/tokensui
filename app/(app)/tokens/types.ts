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
}

export interface TokenOverride {
  value?: string;
  darkValue?: string;
}

export type TokenOverrides = Record<string, TokenOverride>;

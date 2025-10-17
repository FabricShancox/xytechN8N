/** Map boolean → 'include' | 'ignore' (default ignore) */
export function mapIncludeIgnore(v: unknown): 'include' | 'ignore' {
  return v === true ? 'include' : 'ignore';
}
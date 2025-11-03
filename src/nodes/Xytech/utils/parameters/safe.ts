// src/nodes/Xytech/utils/parameters/safe.ts
export function unwrap<T = any>(v: any): T {
  if (v && typeof v === 'object') {
    if ('value' in v && Object.keys(v).length === 1) return (v as any).value;
    if ('v' in v && Object.keys(v).length === 1) return (v as any).v;
  }
  return v as T;
}

export function toStringSafe(raw: any): string {
  const v = unwrap(raw);
  if (v === null || v === undefined) return '';
  if (v instanceof Date && !isNaN(v.valueOf())) return v.toISOString();
  return String(v).trim();
}

export function toCsvArraySafe(values: any): string[] {
  if (Array.isArray(values)) return values.map(toStringSafe).filter(Boolean);
  const s = toStringSafe(values);
  return s ? s.split(',').map((x) => x.trim()).filter(Boolean) : [];
}
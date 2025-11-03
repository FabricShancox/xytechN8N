// src/nodes/Xytech/utils/parameters/normalizeResultColumns.ts
import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { toStringSafe } from './safe';

// ---------- Helpers ----------

// Lenient sanitizer: prefer schema, but never drop all user fields if schema is incomplete
function sanitizeToSchema(list: string[], validFields: Set<string>): string[] {
  const trimmed = (Array.isArray(list) ? list : [])
    .map((s) => toStringSafe(s))
    .filter(Boolean);
  if (!validFields || validFields.size === 0) return trimmed;
  const filtered = trimmed.filter((f) => validFields.has(f));
  return filtered.length > 0 ? filtered : trimmed;
}

// Accepts object, raw JSON string, or URL-encoded JSON. Returns RAW JSON string if possible.
function normalizeCustomJsonLike(value: unknown): string | undefined {
  if (value == null) return undefined;

  // If already an object/array, stringify
  if (typeof value === 'object') {
    try { return JSON.stringify(value as any); } catch { return undefined; }
  }

  // Otherwise treat as string
  let s = toStringSafe(value);
  if (!s) return undefined;

  // URL-encoded JSON? Try decode first
  if (/%7B|%5B/i.test(s)) {
    try { s = decodeURIComponent(s); } catch { /* ignore */ }
  }

  // If looks like JSON, validate + re-stringify
  if ((s.startsWith('{') && s.endsWith('}')) || (s.startsWith('[') && s.endsWith(']'))) {
    try {
      const parsed = JSON.parse(s);
      return JSON.stringify(parsed);
    } catch {
      // keep as-is (some deployments accept raw)
      return s;
    }
  }

  // Not json-looking; pass through (lets caller/server decide)
  return s;
}

// ---------- Builder (RAW JSON; DO NOT URL-ENCODE HERE) ----------

export function buildResultColumnsRecord(
  this: IExecuteFunctions,
  i: number,
  resourceKey: string,
  validFields: Set<string>,
  paramPrefix: string, // e.g., 'getRecordParameters.'
): string | undefined {
  const rc: IDataObject = {};
  let hasAny = false;

  // Top-level fields for this resource
  const LColsRaw = (this.getNodeParameter(`${paramPrefix}resultColumnsL`, i, []) as string[]) || [];
  const LCols = sanitizeToSchema(LColsRaw, validFields);
  if (LCols.length) { rc[resourceKey] = LCols; hasAny = true; }

  // Sub-tables
  const subRoot = (this.getNodeParameter(`${paramPrefix}resultColumnsSubTables`, i, {}) as IDataObject) || {};
  const subTables = ((subRoot.table as IDataObject[]) || []);
  for (const t of subTables) {
    const tableName = toStringSafe((t as any)?.tableName);
    if (!tableName) continue;

    const cols = ((t as any)?.columns as IDataObject)?.column as IDataObject[] || [];
    const names = cols
      .map((c) => toStringSafe((c as any)?.field))
      .filter(Boolean) as string[];

    if (names.length) { (rc as any)[tableName] = names; hasAny = true; }
  }

  return hasAny ? JSON.stringify(rc) : undefined;
}

export function buildResultColumnsList(
  this: IExecuteFunctions,
  i: number,
  _resourceKey: string, // not used for list
  validFields: Set<string>,
  paramPrefix: string, // e.g., 'getListParameters.'
): string | undefined {
  const colsRaw = (this.getNodeParameter(`${paramPrefix}resultColumnsL`, i, []) as string[]) || [];
  const cols = sanitizeToSchema(colsRaw, validFields);
  if (cols.length === 0) return undefined;
  return JSON.stringify({ L: cols });
}

// ---------- Centralized Processor ----------

interface ProcessedResult {
  rc: string | undefined;     // RAW JSON (never URL-encoded)
  rcParamName: string;        // 'resultColumns' (record) or 'resultcolumns' (list), unless overridden
  debugMeta: IDataObject;     // mode + raw custom captures (for optional debugging)
}

/**
 * Returns RAW JSON `rc` (or undefined), a single param name to use, and debug meta.
 * - Reads from `${paramGroupName}.*` first, then falls back to top-level.
 * - Builder returns RAW JSON.
 * - Custom accepts URL-encoded or raw JSON, or an object; returns RAW JSON.
 * - NO URL encoding here. Let the HTTP layer do it via `qs`.
 */
export function processResultColumns(
  this: IExecuteFunctions,
  i: number,
  paramGroupName: 'getRecordParameters' | 'getListParameters',
  operationType: 'getRecord' | 'getList',
  resourceKey: string,
  validFields: Set<string>,
): ProcessedResult {
  const prefix = paramGroupName ? `${paramGroupName}.` : '';

  // mode (prefix → top-level)
  let mode: string | undefined;
  try { mode = this.getNodeParameter(`${prefix}resultColumnsMode`, i, undefined) as string; } catch {}
  if (!mode) { try { mode = this.getNodeParameter('resultColumnsMode', i, undefined) as string; } catch {} }
  mode = mode || 'builder';

  // Builder (prefix first, then top-level fallback just like your working code)
  let rc: string | undefined;
  if (operationType === 'getList') {
    rc = buildResultColumnsList.call(this, i, resourceKey, validFields, prefix);
    if (!rc) rc = buildResultColumnsList.call(this, i, resourceKey, validFields, ''); // fallback
  } else {
    rc = buildResultColumnsRecord.call(this, i, resourceKey, validFields, prefix);
    if (!rc) rc = buildResultColumnsRecord.call(this, i, resourceKey, validFields, ''); // fallback
  }

  // Custom capture (prefix + top-level)
  let rcCustomGroup: any;
  try { rcCustomGroup = this.getNodeParameter(`${prefix}resultColumnsCustom`, i, undefined); } catch {}
  let rcCustomTop: any;
  try { rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined); } catch {}

  // If builder yielded nothing but a custom value exists → use custom value (mode-agnostic for robustness)
  const hasCustom =
    (rcCustomGroup !== undefined && rcCustomGroup !== null && rcCustomGroup !== '') ||
    (rcCustomTop   !== undefined && rcCustomTop   !== null && rcCustomTop   !== '');
  if (!rc && hasCustom) {
    const customCandidate = rcCustomGroup ?? rcCustomTop;
    rc = normalizeCustomJsonLike(customCandidate);
  }

  // Param name (prefix → top-level; default depends on operation type)
  let rcParamName: string | undefined;
  try { rcParamName = this.getNodeParameter(`${prefix}resultColumnsParamName`, i, undefined) as string; } catch {}
  if (!rcParamName) { try { rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined) as string; } catch {} }
  rcParamName = toStringSafe(rcParamName) || (operationType === 'getList' ? 'resultcolumns' : 'resultColumns');

  const debugMeta: IDataObject = { rcMode: mode, rcCustomGroup, rcCustomTop };

  return { rc, rcParamName, debugMeta };
}
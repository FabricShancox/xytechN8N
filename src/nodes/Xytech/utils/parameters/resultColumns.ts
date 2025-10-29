import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { normalizeUrlEncodedJsonParam } from './normalize'; // ⬅️ IMPORT NEW FUNCTION

// Helper to fetch parameters with optional group prefix (e.g., 'getRecordParameters.')
function getParam<T>(ctx: IExecuteFunctions, i: number, key: string, def?: T, prefix = ''): T {
  return ctx.getNodeParameter((prefix ? `${prefix}${key}` : key), i, def as any) as T;
}

// NOTE: sanitizeToSchema function definition and its usage in Builder Mode are unchanged.
function sanitizeToSchema(list: string[], validFields: Set<string>): string[] {
  return (Array.isArray(list) ? list : []).map((s) => String(s).trim()).filter((f) => validFields.has(f));
}

/**
 * Build resultColumns for Get Record: { "[resourceKey]": [ ... ], "<sub>": [ ... ] }
 * @param resourceKey The resource wrapper key, e.g., 'jm_job' or 'jm_work_order'.
 * @param validFields A Set of valid field names for the current resource's schema.
 */
export function buildResultColumnsRecord(
  this: IExecuteFunctions,
  i: number,
  resourceKey: string,
  validFields: Set<string>,
  paramPrefix = '', // e.g., 'getRecordParameters.'
): string | undefined {
  const mode = (getParam<string>(this, i, 'resultColumnsMode', 'builder', paramPrefix) || 'builder');

  if (mode === 'custom') {
    try {
      const custom = getParam<unknown>(this, i, 'resultColumnsCustom', undefined, paramPrefix);
      // ⬅️ FIX: Use normalizeUrlEncodedJsonParam for Custom Mode
      return normalizeUrlEncodedJsonParam(custom, `{"${resourceKey}":["field1","field2"], "jm_split_billing":["fieldA"]}`);
    } catch {
      return undefined;
    }
  }

  // Builder mode (logic remains the same, relies on sanitization)
  const rc: IDataObject = {};
  let hasAny = false;

  // 1. Top-Level Fields
  const LColsRaw = (getParam<string[]>(this, i, 'resultColumnsL', [], paramPrefix) || []);
  const LCols = sanitizeToSchema(LColsRaw, validFields);
  
  if (LCols.length) {
    rc[resourceKey] = LCols;
    hasAny = true;
  }

  // 2. Sub-Table Fields (Only processed in Builder Mode)
  const subRoot = (getParam<IDataObject>(this, i, 'resultColumnsSubTables', {}, paramPrefix) || {});
  const subTables = ((subRoot.table as IDataObject[]) || []);
  for (const t of subTables) {
    const tableName = ((t.tableName as string) || '').trim();
    if (!tableName) continue;

    const cols = ((t.columns as IDataObject)?.column as IDataObject[]) || [];
    const names = cols.map((c) => ((c.field as string) || '').trim()).filter(Boolean) as string[];
    
    if (names.length) {
      rc[tableName] = names;
      hasAny = true;
    }
  }

  // NOTE: Builder mode returns RAW JSON (stringified). Do NOT URL-encode here.
  // Transport (httpRequest) is responsible for encoding when used as a query param.
  return hasAny ? JSON.stringify(rc) : undefined; 
}

/**
 * Build resultColumns for Get List: { "L": [ ... ] }
 * @param resourceKey The resource wrapper key (not used in payload, but included for consistency).
 * @param validFields A Set of valid field names for the current resource's schema.
 */
export function buildResultColumnsList(
  this: IExecuteFunctions,
  i: number,
  resourceKey: string,
  validFields: Set<string>,
  paramPrefix = '', // e.g., 'getRecordParameters.'
): string | undefined {
  const mode = (getParam<string>(this, i, 'resultColumnsMode', 'builder', paramPrefix) || 'builder');

  if (mode === 'custom') {
    try {
      const custom = getParam<unknown>(this, i, 'resultColumnsCustom', undefined, paramPrefix);
      // ⬅️ FIX: Use normalizeUrlEncodedJsonParam for Custom Mode
      return normalizeUrlEncodedJsonParam(custom, '{"L":["field1","field2"]}');
    } catch {
      return undefined;
    }
  }

  // Builder mode (logic remains the same)
  const colsRaw = (getParam<string[]>(this, i, 'resultColumnsL', [], paramPrefix) || []);
  const cols = sanitizeToSchema(colsRaw, validFields);
  
  if (cols.length === 0) return undefined;

  // NOTE: Builder mode returns RAW JSON (stringified). Do NOT URL-encode here.
  // Transport (httpRequest) is responsible for encoding when used as a query param.
  return JSON.stringify({ L: cols });
}
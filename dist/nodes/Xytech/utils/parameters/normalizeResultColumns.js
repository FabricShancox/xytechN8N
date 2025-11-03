"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildResultColumnsRecord = buildResultColumnsRecord;
exports.buildResultColumnsList = buildResultColumnsList;
exports.processResultColumns = processResultColumns;
const safe_1 = require("./safe");
// ---------- Helpers ----------
// Lenient sanitizer: prefer schema, but never drop all user fields if schema is incomplete
function sanitizeToSchema(list, validFields) {
    const trimmed = (Array.isArray(list) ? list : [])
        .map((s) => (0, safe_1.toStringSafe)(s))
        .filter(Boolean);
    if (!validFields || validFields.size === 0)
        return trimmed;
    const filtered = trimmed.filter((f) => validFields.has(f));
    return filtered.length > 0 ? filtered : trimmed;
}
// Accepts object, raw JSON string, or URL-encoded JSON. Returns RAW JSON string if possible.
function normalizeCustomJsonLike(value) {
    if (value == null)
        return undefined;
    // If already an object/array, stringify
    if (typeof value === 'object') {
        try {
            return JSON.stringify(value);
        }
        catch {
            return undefined;
        }
    }
    // Otherwise treat as string
    let s = (0, safe_1.toStringSafe)(value);
    if (!s)
        return undefined;
    // URL-encoded JSON? Try decode first
    if (/%7B|%5B/i.test(s)) {
        try {
            s = decodeURIComponent(s);
        }
        catch { /* ignore */ }
    }
    // If looks like JSON, validate + re-stringify
    if ((s.startsWith('{') && s.endsWith('}')) || (s.startsWith('[') && s.endsWith(']'))) {
        try {
            const parsed = JSON.parse(s);
            return JSON.stringify(parsed);
        }
        catch {
            // keep as-is (some deployments accept raw)
            return s;
        }
    }
    // Not json-looking; pass through (lets caller/server decide)
    return s;
}
// ---------- Builder (RAW JSON; DO NOT URL-ENCODE HERE) ----------
function buildResultColumnsRecord(i, resourceKey, validFields, paramPrefix) {
    const rc = {};
    let hasAny = false;
    // Top-level fields for this resource
    const LColsRaw = this.getNodeParameter(`${paramPrefix}resultColumnsL`, i, []) || [];
    const LCols = sanitizeToSchema(LColsRaw, validFields);
    if (LCols.length) {
        rc[resourceKey] = LCols;
        hasAny = true;
    }
    // Sub-tables
    const subRoot = this.getNodeParameter(`${paramPrefix}resultColumnsSubTables`, i, {}) || {};
    const subTables = (subRoot.table || []);
    for (const t of subTables) {
        const tableName = (0, safe_1.toStringSafe)(t?.tableName);
        if (!tableName)
            continue;
        const cols = t?.columns?.column || [];
        const names = cols
            .map((c) => (0, safe_1.toStringSafe)(c?.field))
            .filter(Boolean);
        if (names.length) {
            rc[tableName] = names;
            hasAny = true;
        }
    }
    return hasAny ? JSON.stringify(rc) : undefined;
}
function buildResultColumnsList(i, _resourceKey, // not used for list
validFields, paramPrefix) {
    const colsRaw = this.getNodeParameter(`${paramPrefix}resultColumnsL`, i, []) || [];
    const cols = sanitizeToSchema(colsRaw, validFields);
    if (cols.length === 0)
        return undefined;
    return JSON.stringify({ L: cols });
}
/**
 * Returns RAW JSON `rc` (or undefined), a single param name to use, and debug meta.
 * - Reads from `${paramGroupName}.*` first, then falls back to top-level.
 * - Builder returns RAW JSON.
 * - Custom accepts URL-encoded or raw JSON, or an object; returns RAW JSON.
 * - NO URL encoding here. Let the HTTP layer do it via `qs`.
 */
function processResultColumns(i, paramGroupName, operationType, resourceKey, validFields) {
    const prefix = paramGroupName ? `${paramGroupName}.` : '';
    // mode (prefix → top-level)
    let mode;
    try {
        mode = this.getNodeParameter(`${prefix}resultColumnsMode`, i, undefined);
    }
    catch { }
    if (!mode) {
        try {
            mode = this.getNodeParameter('resultColumnsMode', i, undefined);
        }
        catch { }
    }
    mode = mode || 'builder';
    // Builder (prefix first, then top-level fallback just like your working code)
    let rc;
    if (operationType === 'getList') {
        rc = buildResultColumnsList.call(this, i, resourceKey, validFields, prefix);
        if (!rc)
            rc = buildResultColumnsList.call(this, i, resourceKey, validFields, ''); // fallback
    }
    else {
        rc = buildResultColumnsRecord.call(this, i, resourceKey, validFields, prefix);
        if (!rc)
            rc = buildResultColumnsRecord.call(this, i, resourceKey, validFields, ''); // fallback
    }
    // Custom capture (prefix + top-level)
    let rcCustomGroup;
    try {
        rcCustomGroup = this.getNodeParameter(`${prefix}resultColumnsCustom`, i, undefined);
    }
    catch { }
    let rcCustomTop;
    try {
        rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined);
    }
    catch { }
    // If builder yielded nothing but a custom value exists → use custom value (mode-agnostic for robustness)
    const hasCustom = (rcCustomGroup !== undefined && rcCustomGroup !== null && rcCustomGroup !== '') ||
        (rcCustomTop !== undefined && rcCustomTop !== null && rcCustomTop !== '');
    if (!rc && hasCustom) {
        const customCandidate = rcCustomGroup ?? rcCustomTop;
        rc = normalizeCustomJsonLike(customCandidate);
    }
    // Param name (prefix → top-level; default depends on operation type)
    let rcParamName;
    try {
        rcParamName = this.getNodeParameter(`${prefix}resultColumnsParamName`, i, undefined);
    }
    catch { }
    if (!rcParamName) {
        try {
            rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined);
        }
        catch { }
    }
    rcParamName = (0, safe_1.toStringSafe)(rcParamName) || (operationType === 'getList' ? 'resultcolumns' : 'resultColumns');
    const debugMeta = { rcMode: mode, rcCustomGroup, rcCustomTop };
    return { rc, rcParamName, debugMeta };
}

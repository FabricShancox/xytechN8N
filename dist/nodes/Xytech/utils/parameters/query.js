"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildQueryFromBuilder = buildQueryFromBuilder;
exports.normalizeCustomQuery = normalizeCustomQuery;
/** Extract “inner” value from UI wrappers like { value: ... } or { v: ... }  */
function unwrap(v) {
    if (v && typeof v === 'object') {
        if ('value' in v && Object.keys(v).length === 1)
            return v.value;
        if ('v' in v && Object.keys(v).length === 1)
            return v.v;
    }
    return v;
}
/** Safely convert any value to a trimmed string (used before further coercion). */
function toStringSafe(raw) {
    const v = unwrap(raw);
    if (v === null || v === undefined)
        return '';
    if (v instanceof Date && !isNaN(v.valueOf()))
        return v.toISOString();
    return String(v).trim();
}
/** Coerce a string-like value into number|boolean|null|string (for JSON query payloads). */
function coerceValue(raw) {
    const s = toStringSafe(raw);
    // number (int/float)
    if (/^-?\d+(\.\d+)?$/.test(s))
        return Number(s);
    // boolean
    if (s.toLowerCase() === 'true')
        return true;
    if (s.toLowerCase() === 'false')
        return false;
    // null
    if (s.toLowerCase() === 'null')
        return null;
    // keep as string
    return s;
}
/** Normalize list source from either array or { item: [{ v }, ...] } into array of primitives */
function normalizeList(values) {
    if (Array.isArray(values)) {
        return values.map((x) => coerceValue(unwrap(x))).filter((x) => toStringSafe(x) !== '');
    }
    const items = (values?.item || []).map((x) => coerceValue(unwrap(x?.v)));
    return items.filter((x) => toStringSafe(x) !== '');
}
function buildQueryFromBuilder(conds) {
    const q = {};
    for (const c of conds || []) {
        const f = toStringSafe(c.field);
        if (!f)
            continue;
        // RANGE
        if (c.operator === '$range') {
            // Accept c.from/c.to or wrapped in c.value.{from,to}
            const fromRaw = c.from ?? c?.value?.from;
            const toRaw = c.to ?? c?.value?.to;
            const fromStr = toStringSafe(fromRaw);
            const toStr = toStringSafe(toRaw);
            if (!fromStr && !toStr)
                continue;
            // If both present, emit as array [from, to]; otherwise degrade to >= or <=
            if (fromStr && toStr) {
                q[f] = { ...(q[f] || {}), $range: [fromStr, toStr] };
            }
            else if (fromStr) {
                q[f] = { ...(q[f] || {}), $gte: coerceValue(fromStr) };
            }
            else if (toStr) {
                q[f] = { ...(q[f] || {}), $lte: coerceValue(toStr) };
            }
            continue;
        }
        // LIST OPERATORS
        if (c.operator === '$in' || c.operator === '$notin' || c.operator === '$likeand') {
            const list = normalizeList(c.values);
            if (!list.length)
                continue;
            q[f] = { ...(q[f] || {}), [c.operator]: list };
            continue;
        }
        // SINGLE-VALUE OPERATORS
        const raw = c.value;
        const valStr = toStringSafe(raw);
        if (!valStr)
            continue;
        const coerced = coerceValue(valStr);
        switch (c.operator) {
            case '$eq':
                // Equal -> bare value (overwrites prior content)
                q[f] = coerced;
                break;
            case '$ne':
            case '$gt':
            case '$gte':
            case '$lt':
            case '$lte':
                q[f] = { ...(q[f] || {}), [c.operator]: coerced };
                break;
            default:
                // Unknown op → treat like $eq
                q[f] = coerced;
                break;
        }
    }
    if (Object.keys(q).length === 0) {
        throw new Error('Add at least one valid condition to the Query.');
    }
    return JSON.stringify(q);
}
function normalizeCustomQuery(input) {
    if (typeof input === 'string') {
        const t = input.trim();
        if (!t)
            throw new Error('Query cannot be empty');
        // Validate JSON, but keep the original string if valid
        try {
            JSON.parse(t);
            return t;
        }
        catch {
            throw new Error('Query must be valid JSON (example: {"job_no":1})');
        }
    }
    if (input && typeof input === 'object') {
        // Ensure it serializes to valid JSON
        return JSON.stringify(input);
    }
    throw new Error('Query must be valid JSON');
}

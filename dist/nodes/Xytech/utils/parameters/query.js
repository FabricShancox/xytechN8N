"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildQueryFromBuilder = buildQueryFromBuilder;
exports.normalizeCustomQuery = normalizeCustomQuery;
function coerceValue(raw) {
    const s = raw.trim();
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
    // leave as string by default
    return s;
}
function buildQueryFromBuilder(conds) {
    const q = {};
    for (const c of conds) {
        const f = (c.field || '').trim();
        if (!f)
            continue;
        if (c.operator === '$range') {
            const from = (c.from || '').trim();
            const to = (c.to || '').trim();
            if (!from || !to)
                continue;
            q[f] = { ...(q[f] || {}), $range: [from, to] };
            continue;
        }
        if (c.operator === '$in' || c.operator === '$notin' || c.operator === '$likeand') {
            const items = (c.values?.item || [])
                .map(x => (x.v || '').trim())
                .filter(Boolean);
            if (!items.length)
                continue;
            q[f] = { ...(q[f] || {}), [c.operator]: items.map(coerceValue) };
            continue;
        }
        // single-value ops
        const raw = c.value?.toString() ?? '';
        const val = raw.trim();
        if (!val)
            continue;
        const coerced = coerceValue(val);
        if (c.operator === '$eq') {
            // Equal -> bare value
            q[f] = coerced;
        }
        else {
            q[f] = { ...(q[f] || {}), [c.operator]: coerced };
        }
    }
    // Guard: Xytech rejects empty filters
    if (Object.keys(q).length === 0) {
        throw new Error('Add at least one valid condition to the Query (Builder).');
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

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.coerceScalar = coerceScalar;
exports.normalizeJsonParam = normalizeJsonParam;
/** Light coercion: "123"->123, "true"->true, "null"->null, otherwise string */
function coerceScalar(val) {
    const t = val.trim();
    if (t === '')
        return t;
    if (/^-?\d+(\.\d+)?$/.test(t))
        return Number(t);
    if (/^(true|false)$/i.test(t))
        return t.toLowerCase() === 'true';
    if (/^null$/i.test(t))
        return null;
    return t;
}
/** Normalize a param that can be an object or a JSON string → returns a JSON string. */
function normalizeJsonParam(value, exampleHint) {
    if (typeof value === 'string') {
        const t = value.trim();
        if (!t)
            throw new Error('Value is required.');
        if (!t.startsWith('{') || !t.endsWith('}')) {
            throw new Error(`Must be valid JSON${exampleHint ? `, e.g. ${exampleHint}` : ''}`);
        }
        return t;
    }
    if (value && Object.keys(value).length) {
        return JSON.stringify(value);
    }
    throw new Error('Value is required.');
}

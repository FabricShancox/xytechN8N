"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unwrap = unwrap;
exports.toStringSafe = toStringSafe;
exports.toCsvArraySafe = toCsvArraySafe;
// src/nodes/Xytech/utils/parameters/safe.ts
function unwrap(v) {
    if (v && typeof v === 'object') {
        if ('value' in v && Object.keys(v).length === 1)
            return v.value;
        if ('v' in v && Object.keys(v).length === 1)
            return v.v;
    }
    return v;
}
function toStringSafe(raw) {
    const v = unwrap(raw);
    if (v === null || v === undefined)
        return '';
    if (v instanceof Date && !isNaN(v.valueOf()))
        return v.toISOString();
    return String(v).trim();
}
function toCsvArraySafe(values) {
    if (Array.isArray(values))
        return values.map(toStringSafe).filter(Boolean);
    const s = toStringSafe(values);
    return s ? s.split(',').map((x) => x.trim()).filter(Boolean) : [];
}

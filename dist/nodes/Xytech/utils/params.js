"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapIncludeIgnore = mapIncludeIgnore;
exports.buildResultColumnsRecord = buildResultColumnsRecord;
exports.buildResultColumnsList = buildResultColumnsList;
exports.buildHeaders = buildHeaders;
exports.applyCustomParams = applyCustomParams;
exports.applySort = applySort;
const safe_1 = require("./parameters/safe");
/** map boolean → include|ignore (default ignore) */
function mapIncludeIgnore(v) {
    return v === true ? 'include' : 'ignore';
}
/** Build resultColumns for Get Job (record): { jm_job:[...], ...subtables } */
function buildResultColumnsRecord(gp) {
    const mode = gp.resultColumnsMode ?? 'builder';
    if (mode === 'builder') {
        const rc = {};
        let hasAny = false;
        const LCols = gp.resultColumnsL || [];
        if (Array.isArray(LCols) && LCols.length) {
            rc['jm_job'] = LCols;
            hasAny = true;
        }
        const subTables = gp.resultColumnsSubTables?.table || [];
        for (const t of subTables) {
            const tableName = (0, safe_1.toStringSafe)(t?.tableName);
            if (!tableName)
                continue;
            const cols = t?.columns?.column || [];
            const names = cols
                .map(c => (0, safe_1.toStringSafe)(c?.field))
                .filter(Boolean);
            if (names.length) {
                rc[tableName] = names;
                hasAny = true;
            }
        }
        return hasAny ? JSON.stringify(rc) : undefined;
    }
    // custom mode: accept object or raw string json
    const custom = gp.resultColumnsCustom;
    if (typeof custom === 'string') {
        // Handle URL-encoded JSON braces gracefully
        let t = custom;
        if (/%7B|%7D|%5B|%5D/i.test(t)) {
            try {
                t = decodeURIComponent(t);
            }
            catch { /* ignore */ }
        }
        const s = t.trim();
        if (s.startsWith('{') && s.endsWith('}'))
            return s;
        return undefined;
    }
    if (custom && typeof custom === 'object' && Object.keys(custom).length) {
        return JSON.stringify(custom);
    }
    return undefined;
}
/** Build resultColumns for Get Job List (list): { L:[...] } */
function buildResultColumnsList(gp) {
    const mode = gp.resultColumnsMode ?? 'builder';
    if (mode === 'builder') {
        const LCols = gp.resultColumnsL || [];
        return Array.isArray(LCols) && LCols.length ? JSON.stringify({ L: LCols }) : undefined;
    }
    const custom = gp.resultColumnsCustom;
    if (typeof custom === 'string') {
        let t = custom;
        if (/%7B|%7D|%5B|%5D/i.test(t)) {
            try {
                t = decodeURIComponent(t);
            }
            catch { /* ignore */ }
        }
        const s = t.trim();
        if (s.startsWith('{') && s.endsWith('}'))
            return s;
        return undefined;
    }
    if (custom && typeof custom === 'object' && Object.keys(custom).length) {
        return JSON.stringify(custom);
    }
    return undefined;
}
/** Pull Custom Headers & SaveArgument header from collection */
function buildHeaders(gp) {
    const headers = {};
    if (gp.saveArgument && Object.keys(gp.saveArgument).length) {
        headers['SaveArgument'] = JSON.stringify(gp.saveArgument);
    }
    const customHeaders = gp.customHeaders?.header;
    if (Array.isArray(customHeaders)) {
        for (const h of customHeaders) {
            const k = (0, safe_1.toStringSafe)(h?.key);
            const v = (0, safe_1.toStringSafe)(h?.val);
            if (k)
                headers[k] = v;
        }
    }
    return headers;
}
/** Apply custom query params into qs */
function applyCustomParams(gp, qs) {
    const customParams = gp.customParams?.param;
    if (Array.isArray(customParams)) {
        for (const p of customParams) {
            const k = (0, safe_1.toStringSafe)(p?.key);
            const v = (0, safe_1.toStringSafe)(p?.val);
            if (k)
                qs[k] = v;
        }
    }
}
/** Build sort (["field dir", ...]) into qs.sort */
function applySort(gp, qs) {
    const sortPairs = gp.sort?.by;
    if (Array.isArray(sortPairs) && sortPairs.length) {
        const exprs = sortPairs
            .map(s => (0, safe_1.toStringSafe)(s?.expr))
            .filter(Boolean);
        if (exprs.length)
            qs.sort = JSON.stringify(exprs);
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applySort = applySort;
/**
 * Builds Xytech-compatible sort parameter.
 * Expected querystring form: sort=["job_desc desc","job_no desc"]
 *
 * Supports both:
 *  - legacy: { sort: { by: [ { expr: "job_desc desc" }, ... ] } }
 *  - structured: { sort: { by: [ { field: "job_desc", direction: "desc" }, ... ] } }
 */
function applySort(gp, qs) {
    const sortRoot = gp?.sort || {};
    const pairs = sortRoot.by || [];
    if (!Array.isArray(pairs) || pairs.length === 0) {
        delete qs.sort;
        return;
    }
    const parts = [];
    for (const s of pairs) {
        const expr = s.expr; // legacy free-text
        const field = s.field?.trim();
        const dirRaw = s.direction?.toLowerCase();
        const dir = dirRaw === 'desc' ? 'desc' : dirRaw === 'asc' ? 'asc' : undefined;
        if (field) {
            // Structured entry wins over expr if present
            parts.push(`${field}${dir === 'desc' ? ' desc' : ''}`);
            continue;
        }
        if (expr && expr.trim()) {
            parts.push(expr.trim());
        }
    }
    // De-dupe while preserving order
    const seen = new Set();
    const finalParts = parts.filter(p => {
        if (seen.has(p))
            return false;
        seen.add(p);
        return true;
    });
    if (finalParts.length > 0) {
        // Xytech expects a JSON array string
        qs.sort = JSON.stringify(finalParts);
    }
    else {
        delete qs.sort;
    }
}

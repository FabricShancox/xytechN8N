"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applySort = applySort;
function applySort(gp, qs) {
    const sortPairs = gp.sort?.by;
    if (Array.isArray(sortPairs) && sortPairs.length) {
        const exprs = sortPairs.map(s => s.expr?.trim()).filter(Boolean);
        if (exprs.length)
            qs.sort = JSON.stringify(exprs);
    }
}

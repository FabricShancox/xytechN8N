"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyCustomParams = applyCustomParams;
function applyCustomParams(gp, qs) {
    const customParams = gp.customParams?.param;
    if (Array.isArray(customParams)) {
        for (const p of customParams) {
            const k = (p.key || '').trim();
            const v = p.val ?? '';
            if (k)
                qs[k] = v;
        }
    }
}

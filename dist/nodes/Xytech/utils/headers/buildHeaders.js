"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildHeaders = buildHeaders;
/** Build headers from SaveArgument + custom header pairs. */
function buildHeaders(gp) {
    const headers = {};
    if (gp.saveArgument && Object.keys(gp.saveArgument).length) {
        headers['SaveArgument'] = JSON.stringify(gp.saveArgument);
    }
    const customHeaders = gp.customHeaders?.header;
    if (Array.isArray(customHeaders)) {
        for (const h of customHeaders) {
            const k = (h.key || '').trim();
            const v = h.val ?? '';
            if (k)
                headers[k] = v;
        }
    }
    return headers;
}

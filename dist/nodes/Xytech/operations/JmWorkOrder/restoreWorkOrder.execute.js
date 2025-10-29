"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execRestoreWorkOrder = execRestoreWorkOrder;
const transport_1 = require("../../transport");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
const saveArgument_1 = require("../../utils/headers/saveArgument");
/**
 * Restore a Work Order by PATCHing just a saveArgument Header.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
async function execRestoreWorkOrder(i, returnItems) {
    const woNoSeq = this.getNodeParameter('wo_no_seq', i);
    if (!woNoSeq || String(woNoSeq).trim() === '') {
        throw new Error('Work Order No/Seq (wo_no_seq) is required.');
    }
    const gp = this.getNodeParameter('restoreParameters', i, {}) || {};
    // Build headers and enforce JSON Patch content type
    const headers = (0, transport_1.buildHeaders)(gp);
    const saveArg = saveArgument_1.sa.unvoidWorkOrder(woNoSeq);
    (0, saveArgument_1.applySaveArgumentHeaders)(headers, saveArg); // auto-selects application/json-patch+json for this action
    // Optional query params (merged via your utility)
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    // PATCH the specific record
    const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;
    // Build readable debug URL (what qs resolves to)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    try {
        // Ask transport for full HTTP response, not just the parsed body
        const res = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
        const statusCode = res && typeof res.statusCode === 'number'
            ? res.statusCode
            : undefined;
        // Some n8n helpers return { body, headers, statusCode }
        const responseBody = res?.body ?? res;
        returnItems.push({
            json: {
                ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                wo_no_seq: woNoSeq,
                endpoint,
                statusCode,
            },
        });
    }
    catch (err) {
        // Capture as much as possible for diagnosis (400s/405s will land here)
        const e = err || {};
        const resp = e.response || {};
        const statusCode = resp.statusCode;
        const respHeaders = resp.headers ?? {};
        const respBody = resp.body ?? e.error ?? e.message;
        returnItems.push({
            json: {
                ok: false,
                error: String(e.message || 'Request failed'),
                wo_no_seq: woNoSeq,
                endpoint,
                statusCode,
                // DEBUG
                _debug_requestUrl: fullUrl,
                _debug_qs: JSON.stringify(qs),
                _debug_headers: headers,
                _debug_rawResponseHeaders: respHeaders,
                _debug_rawResponseBody: respBody,
                request: {
                    method: 'PATCH',
                    url: endpoint,
                },
            },
        });
        // Do NOT rethrow here so your debug is visible even when continueOnFail=false.
        // If you prefer to let the outer runner handle errors, uncomment the next line:
        // throw err;
    }
}

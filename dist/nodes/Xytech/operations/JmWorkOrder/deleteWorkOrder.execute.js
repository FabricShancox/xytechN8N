"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execDeleteWorkOrder = execDeleteWorkOrder;
const transport_1 = require("../../transport");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
const saveArgument_1 = require("../../utils/headers/saveArgument");
/**
 * Void (soft-delete) a Work Order using SaveArgument: {"VoidWorkOrder":"<wo_no_seq>"}.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Sends a minimal body including wo_no_seq.
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
async function execDeleteWorkOrder(i, returnItems) {
    const woNoSeq = this.getNodeParameter('wo_no_seq', i);
    if (!woNoSeq || String(woNoSeq).trim() === '') {
        throw new Error('Work Order No/Seq (wo_no_seq) is required.');
    }
    const gp = this.getNodeParameter('deleteParameters', i, {}) || {};
    // Build headers and apply SaveArgument centrally (sets Accept, Content-Type, SaveArgument)
    const headers = (0, transport_1.buildHeaders)(gp);
    const saveArg = saveArgument_1.sa.voidWorkOrder(woNoSeq);
    (0, saveArgument_1.applySaveArgumentHeaders)(headers, saveArg); // auto-selects application/json-patch+json for this action
    // Optional query params (merged via your utility)
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    // Minimal body including key (some deployments require this even with SaveArgument)
    const body = {
        jm_work_order: [
            {
                wo_no_seq: woNoSeq,
            },
        ],
    };
    // PATCH the specific record
    const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;
    // Build readable debug URL (what qs resolves to)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    try {
        // Request full HTTP response for richer debug
        const res = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, body, qs, undefined, headers, { fullResponse: true });
        const statusCode = res && typeof res.statusCode === 'number'
            ? res.statusCode
            : undefined;
        const responseBody = res?.body ?? res;
        returnItems.push({
            json: {
                ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                wo_no_seq: woNoSeq,
                endpoint,
                statusCode,
                // DEBUG
                // _debug_requestUrl: fullUrl,
                // _debug_qs: JSON.stringify(qs),
                // _debug_headers: headers,
                // _debug_body: body,
                // _debug_rawResponseHeaders: (res as any)?.headers ?? {},
                // _debug_rawResponseBody: responseBody,
                // request: { method: 'PATCH', url: endpoint },
            },
        });
    }
    catch (err) {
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
                _debug_body: body,
                _debug_rawResponseHeaders: respHeaders,
                _debug_rawResponseBody: respBody,
                request: { method: 'PATCH', url: endpoint },
            },
        });
    }
}

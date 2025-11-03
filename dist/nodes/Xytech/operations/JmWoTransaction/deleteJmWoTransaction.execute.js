"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execDeleteJmWoTransaction = execDeleteJmWoTransaction;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
const safe_1 = require("../../utils/parameters/safe");
async function execDeleteJmWoTransaction(i, returnItems) {
    // Required parameters (safe)
    const woNoSeq = (0, safe_1.toStringSafe)(this.getNodeParameter('wo_no_seq', i));
    const trxNo = (0, safe_1.toStringSafe)(this.getNodeParameter('trx_no', i));
    if (!woNoSeq)
        throw new Error('Work Order No Seq (wo_no_seq) is required.');
    if (!trxNo)
        throw new Error('Transaction No (trx_no) is required.');
    const gp = this.getNodeParameter('deleteParameters', i, {}) || {};
    // Build headers & query params
    const headers = (0, headers_1.buildHeaders)(gp);
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    // ✅ Correct nested endpoint path
    const endpoint = `/JmWoTransaction/wo_no_seq=${encodeURIComponent(woNoSeq)}/jm_wo_transaction/trx_no=${encodeURIComponent(trxNo)}`;
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    try {
        // Perform DELETE with full response so we get headers + status
        const resp = await transport_1.xytechRequest.call(this, 'DELETE', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
        const body = resp?.body ?? null;
        const hdrs = resp?.headers ?? {};
        const statusCode = resp?.statusCode;
        returnItems.push({
            json: {
                ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                wo_no_seq: woNoSeq,
                trx_no: trxNo,
                meta: {
                    method: 'DELETE',
                    headers: hdrs,
                    statusCode,
                },
                // _debug: {
                //   requestUrl: fullUrl,
                //   requestHeaders: headers,
                //   queryParams: qs,
                //   rawBody: body,
                //   responseHeaders: hdrs,
                //   statusCode,
                // },
            },
        });
    }
    catch (err) {
        const resp = err?.response || {};
        const hdrs = resp?.headers ?? {};
        const statusCode = resp?.statusCode;
        returnItems.push({
            json: {
                ok: false,
                error: String(err?.message || 'Request failed'),
                wo_no_seq: woNoSeq,
                trx_no: trxNo,
                meta: {
                    method: 'DELETE',
                    statusCode,
                    headers: hdrs,
                },
                // _debug: {
                //   requestUrl: fullUrl,
                //   requestHeaders: headers,
                //   queryParams: qs,
                //   responseHeaders: hdrs,
                //   responseBody: resp?.body ?? null,
                //   errorStack: err?.stack,
                //   statusCode,
                // },
            },
        });
    }
}

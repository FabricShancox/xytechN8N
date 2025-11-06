"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execDeleteSchRosterTimeOff = execDeleteSchRosterTimeOff;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const parameters_1 = require("../../utils/parameters");
const safe_1 = require("../../utils/parameters/safe");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execDeleteSchRosterTimeOff(i) {
    // 1) Required identifier
    const trxNo = (0, safe_1.toStringSafe)(this.getNodeParameter('trx_no', i, '')).trim();
    if (!trxNo) {
        throw new Error('Transaction No (trx_no) is required.');
    }
    // 2) Optional request-level params (headers & qs)
    const gp = this.getNodeParameter('deleteParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    headers['Accept'] = headers['Accept'] || 'application/json';
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 3) Endpoint
    const endpoint = `/SchRosterTimeOff/trx_no=${encodeURIComponent(trxNo)}`;
    // 4) Debug URL (handy during iteration)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // 5) Execute
    try {
        const res = await transport_1.xytechRequest.call(this, 'DELETE', endpoint, undefined, // no body for delete
        qs, undefined, headers, { fullResponse: true });
        const statusCode = res?.statusCode;
        const responseBody = res?.body ?? res;
        return [
            {
                json: {
                    ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                    trx_no: trxNo,
                    endpoint,
                    statusCode,
                    // DEBUG
                    // _debug_requestUrl: fullUrl,
                    // _debug_headers: headers,
                    // _debug_qs: qs,
                    // _debug_rawResponseBody: responseBody,
                },
            },
        ];
    }
    catch (err) {
        const e = err || {};
        const resp = e.response || {};
        const statusCode = resp.statusCode;
        const respHeaders = resp.headers ?? {};
        const respBody = resp.body ?? e.error ?? e.message;
        return [
            {
                json: {
                    ok: false,
                    error: String(e.message || 'Request failed'),
                    trx_no: trxNo,
                    endpoint,
                    statusCode,
                    // DEBUG
                    _debug_requestUrl: fullUrl,
                    _debug_headers: headers,
                    _debug_qs: qs,
                    _debug_rawResponseHeaders: respHeaders,
                    _debug_rawResponseBody: respBody,
                },
            },
        ];
    }
}

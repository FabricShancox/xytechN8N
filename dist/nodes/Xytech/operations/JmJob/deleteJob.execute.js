"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execDeleteJob = execDeleteJob;
const transport_1 = require("../../transport");
const parameters_1 = require("../../utils/parameters");
const safe_1 = require("../../utils/parameters/safe");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execDeleteJob(i, returnItems) {
    // ✅ Safe, trim-proof read
    const jobNo = (0, safe_1.toStringSafe)(this.getNodeParameter('job_no', i));
    if (!jobNo) {
        throw new Error('Job Number (job_no) is required.');
    }
    const gp = this.getNodeParameter('deleteParameters', i, {}) || {};
    // ✅ Headers & QS
    const headers = ((0, transport_1.buildHeaders)(gp) || {});
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
    // Pretty URL for debug
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    try {
        // ✅ Ask for full response so we can surface statusCode/headers
        const resp = await transport_1.xytechRequest.call(this, 'DELETE', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
        const statusCode = typeof resp?.statusCode === 'number' ? resp.statusCode : undefined;
        returnItems.push({
            json: {
                ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                job_no: jobNo,
                meta: {
                    method: 'DELETE',
                    statusCode,
                    responseHeaders: resp?.headers ?? {},
                },
                // DEBUG
                _debug_requestUrl: fullUrl,
                _debug_qs: qs,
                _debug_headersSent: headers,
            },
        });
    }
    catch (err) {
        // Surface as much context as possible
        const resp = err?.response || {};
        const statusCode = typeof resp.statusCode === 'number' ? resp.statusCode : undefined;
        returnItems.push({
            json: {
                ok: false,
                error: String(err?.message || 'Request failed'),
                job_no: jobNo,
                meta: {
                    method: 'DELETE',
                    statusCode,
                    responseHeaders: resp.headers ?? {},
                },
                // DEBUG
                _debug_requestUrl: fullUrl,
                _debug_qs: qs,
                _debug_headersSent: headers,
                _debug_rawResponseBody: resp.body ?? err?.error ?? null,
            },
        });
    }
}

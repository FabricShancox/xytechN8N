"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetJob = execGetJob;
const transport_1 = require("../../transport");
// schema
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
// params
const parameters_1 = require("../../utils/parameters");
const normalizeResultColumns_1 = require("../../utils/parameters/normalizeResultColumns");
// headers
const headers_1 = require("../../utils/headers");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetJob(i) {
    const jobNo = this.getNodeParameter('job_no', i);
    const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {});
    const RESOURCE_KEY = 'jm_job';
    const VALID_FIELDS_SET = new Set(JmJob_fields_1.jmJobFields);
    const qs = {};
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // 1) Centralized result columns (RAW JSON, not encoded)
    const { rc, rcParamName, debugMeta } = normalizeResultColumns_1.processResultColumns.call(this, i, 'getRecordParameters', 'getRecord', RESOURCE_KEY, VALID_FIELDS_SET);
    // 2) Apply any additional custom params first
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 3) Use a single param name, avoid duplicates
    if (rc) {
        qs[rcParamName] = rc;
        // Remove only the aliases we did NOT choose
        const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
        for (const key of aliases) {
            if (key !== rcParamName) {
                delete qs[key];
            }
        }
    }
    const headers = (0, headers_1.buildHeaders)(gp);
    const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
    // Debug URL (readable)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // Execute (transport returns parsed BODY)
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
    const arr = Array.isArray(res) ? res : [res];
    return arr.map((r) => ({
        json: {
            ...r,
            // DEBUG (comment out later)
            // _debug_requestUrl: fullUrl,
            // _debug_resultColumnsRaw: rc ?? null,
            // _debug_rcParamName: rcParamName,
            // _debug_qs: JSON.stringify(qs),
            // _debug_meta: debugMeta,
        },
    }));
}

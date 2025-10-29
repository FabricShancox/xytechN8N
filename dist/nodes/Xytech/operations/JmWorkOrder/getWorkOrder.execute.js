"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetWorkOrder = execGetWorkOrder;
const transport_1 = require("../../transport");
// schema
const JmWorkOrder_fields_1 = require("../../schemas/JmWorkOrder.fields");
// params
const parameters_1 = require("../../utils/parameters");
const normalizeResultColumns_1 = require("../../utils/parameters/normalizeResultColumns");
// headers
const headers_1 = require("../../utils/headers");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetWorkOrder(i) {
    const woNoSeq = this.getNodeParameter('wo_no_seq', i);
    const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {});
    const RESOURCE_KEY = 'jm_work_order';
    const VALID_FIELDS_SET = new Set(JmWorkOrder_fields_1.jmWorkOrderFields);
    // base qs
    const qs = {};
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // 1) Centralized result columns (grouped → top-level; custom fallback; returns RAW JSON)
    const { rc, rcParamName, debugMeta } = normalizeResultColumns_1.processResultColumns.call(this, i, 'getRecordParameters', 'getRecord', RESOURCE_KEY, VALID_FIELDS_SET);
    // 2) Apply any extra (custom) params
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 3) Use a single param name and remove unchosen aliases
    if (rc) {
        qs[rcParamName] = rc;
        const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
        for (const key of aliases) {
            if (key !== rcParamName)
                delete qs[key];
        }
    }
    const headers = (0, headers_1.buildHeaders)(gp);
    // endpoint (no manual query string here)
    const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;
    // Readable debug URL
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // Execute (transport returns parsed BODY)
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
    const arr = Array.isArray(res) ? res : [res];
    return arr.map((r) => ({
        json: {
            ...r,
            // DEBUG (comment/remove later)
            //   _debug_requestUrl: fullUrl,
            //   _debug_resultColumnsRaw: rc ?? null,
            //   _debug_rcParamName: rcParamName,
            //   _debug_qs: JSON.stringify(qs),
            //   _debug_meta: debugMeta,
        },
    }));
}

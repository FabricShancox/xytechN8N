"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetJobList = execGetJobList;
const transport_1 = require("../../transport");
// schema (for builder sanitization)
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
// params
const parameters_1 = require("../../utils/parameters");
const normalizeResultColumns_1 = require("../../utils/parameters/normalizeResultColumns");
// headers
const headers_1 = require("../../utils/headers");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetJobList(i) {
    const pageSize = this.getNodeParameter('listPageSize', i);
    const page = this.getNodeParameter('listPage', i);
    const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false);
    const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {});
    const RESOURCE_KEY = 'jm_job';
    const VALID_FIELDS_SET = new Set(JmJob_fields_1.jmJobFields);
    // Base qs
    const qs = { pageSize, page };
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // Query construction
    if (useCustomQuery) {
        const custom = this.getNodeParameter('listQueryCustom', i);
        qs.query = (0, parameters_1.normalizeCustomQuery)(custom);
    }
    else {
        const builderRoot = this.getNodeParameter('listQueryBuilder', i, {});
        const conds = builderRoot?.condition || [];
        qs.query = (0, parameters_1.buildQueryFromBuilder)(conds);
    }
    if (!qs.query)
        delete qs.query;
    // Sort
    (0, parameters_1.applySort)(gp, qs);
    // Centralized resultColumns (builder → top-level; custom fallback; RAW JSON)
    const { rc, rcParamName, debugMeta } = normalizeResultColumns_1.processResultColumns.call(this, i, 'getListParameters', 'getList', RESOURCE_KEY, VALID_FIELDS_SET);
    // Extra custom params
    (0, parameters_1.applyCustomParams)(gp, qs);
    // Use a single param name, avoid duplicates
    if (rc) {
        qs[rcParamName] = rc;
        const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
        for (const key of aliases) {
            if (key !== rcParamName)
                delete qs[key];
        }
    }
    const headers = (0, headers_1.buildHeaders)(gp);
    const endpoint = '/JmJobList';
    // Debug URL (readable)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // Execute (transport returns parsed BODY)
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
    const body = res;
    const arr = Array.isArray(body) ? body : [body];
    return arr.map((r) => ({
        json: {
            data: r,
            meta: {
                // populate if you later switch transport to return full response
                headers: {},
                statusCode: undefined,
            },
            // DEBUG (comment/remove later)
            // _debug_requestUrl: fullUrl,
            // _debug_resultColumnsRaw: rc ?? null,
            // _debug_rcParamName: rcParamName,
            // _debug_qs: JSON.stringify(qs),
            // _debug_meta: debugMeta,
        },
    }));
}

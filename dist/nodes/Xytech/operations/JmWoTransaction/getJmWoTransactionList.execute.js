"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetJmWoTransactionList = execGetJmWoTransactionList;
const transport_1 = require("../../transport");
// schema
const JmWoTransaction_fields_1 = require("../../schemas/JmWoTransaction.fields");
// params
const parameters_1 = require("../../utils/parameters");
const normalizeResultColumns_1 = require("../../utils/parameters/normalizeResultColumns");
// headers
const headers_1 = require("../../utils/headers");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetJmWoTransactionList(i) {
    const pageSize = this.getNodeParameter('listPageSize', i);
    const page = this.getNodeParameter('listPage', i);
    const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false);
    const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {});
    const RESOURCE_KEY = 'jm_wo_transaction';
    const VALID_FIELDS_SET = new Set(JmWoTransaction_fields_1.jmWoTransactionFields);
    // ── Base qs
    const qs = { pageSize, page };
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // ── Query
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
    // ── Sort & extra params
    (0, parameters_1.applySort)(gp, qs);
    (0, parameters_1.applyCustomParams)(gp, qs);
    // ── resultColumns (builder → top-level; custom fallback; RAW JSON)
    const { rc, rcParamName, debugMeta } = normalizeResultColumns_1.processResultColumns.call(this, i, 'getListParameters', 'getList', RESOURCE_KEY, VALID_FIELDS_SET);
    if (rc) {
        qs[rcParamName] = rc;
        const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
        for (const key of aliases) {
            if (key !== rcParamName)
                delete qs[key];
        }
    }
    const headers = (0, headers_1.buildHeaders)(gp);
    const endpoint = '/JmTrxList';
    // Readable debug URL
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // Execute — try to get full response (headers + status) when available
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
    const responseBody = res?.body ?? res;
    const responseHeaders = res?.headers ?? {};
    const statusCode = typeof res?.statusCode === 'number' ? res.statusCode : undefined;
    const arr = Array.isArray(responseBody) ? responseBody : [responseBody];
    return arr.map((r) => ({
        json: {
            data: r,
            meta: {
                headers: responseHeaders,
                statusCode,
            },
            // DEBUG (enable if needed)
            // _debug_requestUrl: fullUrl,
            // _debug_resultColumnsRaw: rc ?? null,
            // _debug_rcParamName: rcParamName,
            // _debug_qs: qs,
            // _debug_meta: debugMeta,
        },
    }));
}

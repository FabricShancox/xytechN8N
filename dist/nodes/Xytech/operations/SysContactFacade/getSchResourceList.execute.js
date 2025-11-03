"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetSchResourceList = execGetSchResourceList;
const transport_1 = require("../../transport");
// schema
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
// params
const parameters_1 = require("../../utils/parameters");
const normalizeResultColumns_1 = require("../../utils/parameters/normalizeResultColumns");
// headers
const headers_1 = require("../../utils/headers");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetSchResourceList(i) {
    const pageSize = this.getNodeParameter('listPageSize', i);
    const page = this.getNodeParameter('listPage', i);
    const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false);
    const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {});
    const RESOURCE_KEY = 'sch_resource';
    const VALID_FIELDS_SET = new Set(SchResource_fields_1.schResourceFields);
    // Base qs
    const qs = { pageSize, page };
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // Query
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
    // Sort + extra params
    (0, parameters_1.applySort)(gp, qs);
    (0, parameters_1.applyCustomParams)(gp, qs);
    // Result Columns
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
    const endpoint = '/SchResourceList';
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // 🔸 Ask for full response so we can read headers + status
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers, { fullResponse: true });
    // With fullResponse=true, transport returns a normalized shape:
    // { statusCode?: number, headers: IDataObject, body: any }
    const statusCode = res.statusCode;
    const responseHeaders = res.headers ?? {};
    const body = res.body;
    const arr = Array.isArray(body) ? body : [body];
    return arr.map((r) => ({
        json: {
            data: r,
            meta: {
                headers: responseHeaders,
                statusCode,
            },
            // DEBUG (optional)
            //   _debug_requestUrl: fullUrl,
            //   _debug_qs: qs,
            //   _debug_meta: debugMeta,
        },
    }));
}

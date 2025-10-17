"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetJobList = execGetJobList;
const transport_1 = require("../../transport");
// parameters
const parameters_1 = require("../../utils/parameters");
// headers
const headers_1 = require("../../utils/headers");
async function execGetJobList(i) {
    const pageSize = this.getNodeParameter('listPageSize', i);
    const page = this.getNodeParameter('listPage', i);
    const queryMode = this.getNodeParameter('listQueryMode', i);
    const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {});
    const qs = { pageSize, page };
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    if (queryMode === 'custom') {
        const custom = this.getNodeParameter('listQueryCustom', i);
        qs.query = (0, parameters_1.normalizeCustomQuery)(custom);
    }
    else {
        const builderRoot = this.getNodeParameter('listQueryBuilder', i, {});
        const conds = builderRoot?.condition || [];
        const conditions = conds.map((c) => ({
            field: (c.field || '').trim(),
            operator: c.operator || '$eq',
            value: c.value || '',
            values: c.values,
            from: c.from || '',
            to: c.to || '',
        }));
        qs.query = (0, parameters_1.buildQueryFromBuilder)(conditions);
    }
    // Sort & resultColumns
    (0, parameters_1.applySort)(gp, qs);
    const rc = parameters_1.buildResultColumnsList.call(this, i);
    if (rc)
        qs.resultColumns = rc;
    // Headers & extra params
    (0, parameters_1.applyCustomParams)(gp, qs);
    const headers = (0, headers_1.buildHeaders)(gp);
    const res = await transport_1.xytechRequest.call(this, 'GET', '/JmJobList', undefined, qs, undefined, headers);
    const arr = Array.isArray(res) ? res : [res];
    return arr.map((r) => ({ json: r }));
}

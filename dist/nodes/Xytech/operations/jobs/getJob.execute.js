"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetJob = execGetJob;
const transport_1 = require("../../transport");
// parameters
const parameters_1 = require("../../utils/parameters");
// headers
const headers_1 = require("../../utils/headers");
async function execGetJob(i) {
    const jobNo = this.getNodeParameter('job_no', i);
    const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {});
    const qs = {};
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    (0, parameters_1.applySort)(gp, qs);
    const rc = parameters_1.buildResultColumnsRecord.call(this, i);
    if (rc)
        qs.resultColumns = rc;
    (0, parameters_1.applyCustomParams)(gp, qs);
    const headers = (0, headers_1.buildHeaders)(gp);
    const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
    const arr = Array.isArray(res) ? res : [res];
    return arr.map((r) => ({ json: r }));
}

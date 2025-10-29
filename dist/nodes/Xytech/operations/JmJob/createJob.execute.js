"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateJob = execCreateJob;
const transport_1 = require("../../transport");
async function execCreateJob(i) {
    const job_desc = this.getNodeParameter('job_desc', i);
    const cust_id = this.getNodeParameter('cust_id', i);
    const job_type_no = this.getNodeParameter('job_type_no', i);
    const status_code = this.getNodeParameter('status_code', i);
    const extraPairs = this.getNodeParameter('additionalFields.field', i, []);
    const extras = {};
    for (const kv of extraPairs) {
        const key = (kv.fieldId || '').trim();
        if (key)
            extras[key] = kv.value;
    }
    const customPairs = this.getNodeParameter('customFields.field', i, []) || [];
    for (const cf of customPairs) {
        const key = (cf.fieldId || '').trim();
        if (key)
            extras[key] = cf.value;
    }
    const body = {
        jm_job: [
            {
                job_desc,
                cust_id,
                job_type_no,
                Active: { status_code },
                ...extras,
            },
        ],
    };
    const created = await transport_1.xytechRequest.call(this, 'POST', '/JmJob', body);
    return [{ json: created }];
}

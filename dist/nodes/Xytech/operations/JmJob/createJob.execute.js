"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateJob = execCreateJob;
const transport_1 = require("../../transport");
const safe_1 = require("../../utils/parameters/safe"); // ✅ safer string handling
async function execCreateJob(i) {
    // ✅ Core fields (still typed)
    const job_desc = (0, safe_1.toStringSafe)(this.getNodeParameter('job_desc', i));
    const cust_id = (0, safe_1.toStringSafe)(this.getNodeParameter('cust_id', i));
    const job_type_no = Number(this.getNodeParameter('job_type_no', i));
    const status_code = (0, safe_1.toStringSafe)(this.getNodeParameter('status_code', i));
    // ✅ Safe parse additional fields
    const extraPairs = this.getNodeParameter('additionalFields.field', i, []);
    const extras = {};
    for (const kv of extraPairs) {
        const key = (0, safe_1.toStringSafe)(kv?.fieldId);
        if (key)
            extras[key] = kv?.value;
    }
    // ✅ Safe parse custom fields
    const customPairs = this.getNodeParameter('customFields.field', i, []) || [];
    for (const cf of customPairs) {
        const key = (0, safe_1.toStringSafe)(cf?.fieldId);
        if (key)
            extras[key] = cf?.value;
    }
    // ✅ Request body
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
    // ✅ Call Xytech transport
    const created = await transport_1.xytechRequest.call(this, 'POST', '/JmJob', body);
    // ✅ Structured debug info for n8n output
    return [
        {
            json: {
                ...created,
                _debug: {
                    endpoint: '/JmJob',
                    payload: body,
                },
            },
        },
    ];
}

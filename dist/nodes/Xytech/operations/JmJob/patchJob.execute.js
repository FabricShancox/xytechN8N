"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchJob = execPatchJob;
const transport_1 = require("../../transport");
// headers
const headers_1 = require("../../utils/headers");
// parameters
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction"); // NEW IMPORT
async function execPatchJob(i) {
    // Required identifier
    const jobNo = this.getNodeParameter('job_no', i);
    // Optional custom fields check (needed for displayOptions logic)
    const useCustom = this.getNodeParameter('useCustomFields', i, false);
    // Optional headers/SaveArgument
    const gp = this.getNodeParameter('patchParameters', i, {}) || {};
    // 1. Extract schema-driven fields (key is 'field')
    const schemaFields = fieldExtraction_1.extractFieldsToMap.call(this, i, 'fieldsToUpdate', 'field');
    // 2. Extract custom fields (key is 'name')
    let customFields = {};
    if (useCustom) {
        customFields = fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name');
    }
    // Build the "POST-like" payload for PATCH
    // { "jm_job": [ { "job_no": { "job_no": <num> }, <field1>: <val1>, ... } ] }
    const record = {
        job_no: { job_no: jobNo },
        ...schemaFields,
        ...customFields,
    };
    const payload = { jm_job: [record] };
    // Build headers and enforce JSON Patch content type
    const headers = (0, headers_1.buildHeaders)(gp);
    headers['Accept'] = headers['Accept'] || 'application/json';
    headers['Content-Type'] = 'application/json-patch+json';
    const resp = await transport_1.xytechRequest.call(this, 'PATCH', `/JmJob/job_no=${jobNo}`, payload, undefined, undefined, headers, { fullResponse: true });
    const body = resp?.body;
    const hdrs = resp?.headers ?? {};
    const statusCode = resp?.statusCode;
    const arr = Array.isArray(body) ? body : [body];
    return arr.map((r) => ({
        json: {
            ok: true,
            data: r,
            meta: {
                job_no: jobNo,
                method: 'PATCH',
                headers: hdrs,
                statusCode,
            },
        },
    }));
}

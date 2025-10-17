"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchJob = execPatchJob;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const parameters_1 = require("../../utils/parameters");
function normalizeDateMidnight(v) {
    // If user picked date-only, keep it and add midnight in ISO-ish form
    if (typeof v === 'string') {
        const dateOnly = v.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
        if (dateOnly)
            return `${dateOnly}T00:00:00`;
    }
    const d = new Date(v);
    if (!isNaN(d.getTime())) {
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}T00:00:00`;
    }
    return String(v ?? '');
}
async function execPatchJob(i) {
    const jobNo = this.getNodeParameter('job_no', i);
    // Read optional core fields
    const core = (this.getNodeParameter('core', i, {}) ?? {});
    // Build new body shape: { jm_job: [ { job_no, ...fields } ] }
    const job_desc = core.job_desc || '';
    const cust_id = core.cust_id || '';
    const job_type_no = core.job_type_no;
    const status_code = core.status_code || '';
    const date_started = core.date_started;
    // Base jm_job with mandatory job_no
    const jmJob = {
        job_no: /^\d+$/.test(jobNo) ? Number(jobNo) : jobNo,
    };
    // Map supported core fields directly
    if (job_desc)
        jmJob.job_desc = job_desc;
    if (cust_id)
        jmJob.cust_id = cust_id;
    if (typeof job_type_no === 'number' && !Number.isNaN(job_type_no)) {
        jmJob.job_type_no = job_type_no;
    }
    // Status code should be sent under the field name `active`
    if (status_code) {
        jmJob.active = status_code;
    }
    if (date_started) {
        jmJob.date_started = normalizeDateMidnight(date_started);
    }
    // Additional key/value pairs -> merge into jm_job[0]
    const extraPairs = this.getNodeParameter('additionalFields.field', i, []);
    for (const kv of extraPairs) {
        const key = (kv.fieldId || '').trim();
        if (!key)
            continue;
        jmJob[key] = kv.value;
    }
    const body = { jm_job: [jmJob] };
    // Query params (optional)
    const qs = {};
    const gp = (this.getNodeParameter('patchParameters', i, {}) ?? {});
    (0, parameters_1.applyCustomParams)(gp, qs);
    // Headers: merge user headers
    const headers = ((0, headers_1.buildHeaders)(gp) || {});
    headers['Content-Type'] = 'application/json-patch+json';
    const endpoint = `/JmJob/Job_no=${encodeURIComponent(jobNo)}`;
    const res = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, body, qs, undefined, headers);
    // Always emit a helpful summary that includes exactly what we sent and what we received
    const statusCode = (res && typeof res.statusCode === 'number') ? res.statusCode : undefined;
    return [
        {
            json: {
                ok: true,
                job_no: jobNo,
                endpoint,
                statusCode: statusCode ?? (res ? undefined : 204),
                request: {
                    method: 'PATCH',
                    url: endpoint,
                    headers,
                    body,
                    qs,
                },
                response: res ?? { status: 204, message: 'No Content' },
            },
        },
    ];
}

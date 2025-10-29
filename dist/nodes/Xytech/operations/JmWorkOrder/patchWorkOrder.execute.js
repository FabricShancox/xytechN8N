"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchWorkOrder = execPatchWorkOrder;
const transport_1 = require("../../transport");
// headers
const headers_1 = require("../../utils/headers");
// parameters
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const normalize_1 = require("../../utils/parameters/normalize");
async function execPatchWorkOrder(i) {
    // Required identifier
    const woNoSeq = this.getNodeParameter('wo_no_seq', i);
    // Optional custom fields check
    const useCustom = this.getNodeParameter('useCustomFields', i, false);
    // Optional headers/SaveArgument
    const gp = this.getNodeParameter('patchParameters', i, {}) || {};
    // 1. Extract schema-driven fields (key is 'field')
    const schemaFields = fieldExtraction_1.extractFieldsToMap.call(this, i, 'fieldsToUpdate', 'field');
    // 2. Extract custom fields (key is 'name' for patch/arbitrary fields)
    let customFields = {};
    if (useCustom) {
        customFields = fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name');
    }
    // 3. EXPLICITLY NORMALIZE DURATION FIELDS (Setup/Bumper)
    // Check if either field was updated and requires normalization
    const rawSetupTime = schemaFields.setup_time;
    const rawBumperTime = schemaFields.bumper_time;
    // Normalize if value exists; if not, they won't be added to the payload.
    const setupTime = rawSetupTime !== undefined ? (0, normalize_1.normalizeDurationString)(rawSetupTime) : undefined;
    const bumperTime = rawBumperTime !== undefined ? (0, normalize_1.normalizeDurationString)(rawBumperTime) : undefined;
    // Clean up the schemaFields map if they exist to prevent raw string duplication
    if (rawSetupTime !== undefined)
        delete schemaFields.setup_time;
    if (rawBumperTime !== undefined)
        delete schemaFields.bumper_time;
    // Build the "POST-like" payload for PATCH
    // { "jm_work_order": [ { "wo_no_seq": { "wo_no_seq": <key> }, <field1>: <val1>, ... } ] }
    const record = {
        wo_no_seq: { wo_no_seq: woNoSeq },
        // Add normalized fields only if they were passed and successfully normalized
        ...(setupTime ? { setup_time: setupTime } : {}),
        ...(bumperTime ? { bumper_time: bumperTime } : {}),
        // Add all other fields
        ...schemaFields,
        ...customFields,
    };
    const payload = { jm_work_order: [record] };
    // Build headers and enforce JSON Patch content type
    const headers = (0, headers_1.buildHeaders)(gp);
    headers['Accept'] = headers['Accept'] || 'application/json';
    headers['Content-Type'] = 'application/json-patch+json';
    // Endpoint targeting the specific Work Order key
    const resp = await transport_1.xytechRequest.call(this, 'PATCH', `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`, payload, undefined, undefined, headers, { fullResponse: true });
    const body = resp?.body;
    const hdrs = resp?.headers ?? {};
    const statusCode = resp?.statusCode;
    const arr = Array.isArray(body) ? body : [body];
    return arr.map((r) => ({
        json: {
            ok: true,
            data: r,
            meta: {
                wo_no_seq: woNoSeq,
                method: 'PATCH',
                headers: hdrs,
                statusCode,
            },
        },
    }));
}

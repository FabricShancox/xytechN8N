"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateWorkOrder = execCreateWorkOrder;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const normalize_1 = require("../../utils/parameters/normalize");
const saveArgument_1 = require("../../utils/headers/saveArgument");
async function execCreateWorkOrder(i) {
    // --- Core fields ---
    const wo_desc = this.getNodeParameter('wo_desc', i);
    const wo_type_no = this.getNodeParameter('wo_type_no', i);
    const wo_begin_dt = this.getNodeParameter('wo_begin_dt', i);
    const wo_end_dt = this.getNodeParameter('wo_end_dt', i);
    const jobNo = this.getNodeParameter('job_no', i, undefined);
    const useCustom = this.getNodeParameter('useCustomFields', i, false);
    // --- Headers & SaveArgument ---
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    const rawSaveArg = this.getNodeParameter('saveArgument', i, {}) || {};
    const normalized = (0, saveArgument_1.normalizeSaveArgumentUi)(rawSaveArg);
    const saveArgHeader = (0, saveArgument_1.resolveSaveArgumentHeader)(rawSaveArg);
    if (saveArgHeader)
        (0, saveArgument_1.applySaveArgumentHeaders)(headers, saveArgHeader);
    // --- Extract fields ---
    const schemaExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    const customExtras = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
    // --- Normalize duration fields ---
    const rawSetupTime = schemaExtras.setup_time;
    const rawBumperTime = schemaExtras.bumper_time;
    const setupTime = (0, normalize_1.normalizeDurationString)(rawSetupTime);
    const bumperTime = (0, normalize_1.normalizeDurationString)(rawBumperTime);
    if (rawSetupTime)
        delete schemaExtras.setup_time;
    if (rawBumperTime)
        delete schemaExtras.bumper_time;
    // --- Build payload ---
    const record = {
        wo_desc,
        wo_type_no: { wo_type_no },
        wo_begin_dt,
        wo_end_dt,
        ...(jobNo ? { job_no: { job_no: jobNo } } : {}),
        ...(setupTime ? { setup_time: setupTime } : {}),
        ...(bumperTime ? { bumper_time: bumperTime } : {}),
        ...schemaExtras,
        ...customExtras,
    };
    // ✅ Centralized SaveArgument → body effects (e.g., add wo_template_no)
    (0, saveArgument_1.applySaveArgumentBodyEffects)('JmWorkOrder', normalized, record);
    const body = { jm_work_order: [record] };
    // --- Request ---
    const created = await transport_1.xytechRequest.call(this, 'POST', '/JmWorkOrder', body, undefined, undefined, headers);
    // --- Return (with optional debug) ---
    return [
        {
            json: {
                ...created,
                _debug_saveArgument_raw: rawSaveArg,
                _debug_saveArgument_normalized: normalized,
                _debug_saveArgument_header: saveArgHeader,
                _debug_headers_final: headers,
                _debug_body_sent: body,
            },
        },
    ];
}

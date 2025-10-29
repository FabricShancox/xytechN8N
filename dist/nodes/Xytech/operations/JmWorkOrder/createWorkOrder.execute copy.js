"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateWorkOrder = execCreateWorkOrder;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const normalize_1 = require("../../utils/parameters/normalize");
const saveArgument_1 = require("../../utils/headers/saveArgument");
async function execCreateWorkOrder(i) {
    // Required Core Fields
    const wo_desc = this.getNodeParameter('wo_desc', i);
    const wo_type_no = this.getNodeParameter('wo_type_no', i);
    const wo_begin_dt = this.getNodeParameter('wo_begin_dt', i);
    const wo_end_dt = this.getNodeParameter('wo_end_dt', i);
    const jobNo = this.getNodeParameter('job_no', i, undefined);
    // Optional template for SaveArgument
    const templateNo = this.getNodeParameter('wo_template_no', i, undefined);
    const loadChildTemplates = this.getNodeParameter('wo_load_child_templates', i, false);
    // Optional custom fields check
    const useCustom = this.getNodeParameter('useCustomFields', i, false);
    // Headers & optional SaveArguments
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    // If a template number was provided, attach SaveArgument header
    if (templateNo) {
        const saveArg = saveArgument_1.sa.loadTemplate(templateNo, { loadChildTemplates });
        (0, saveArgument_1.applySaveArgumentHeaders)(headers, saveArg); // adds Accept, Content-Type, and SaveArgument
    }
    // Extract schema-backed and custom fields
    const schemaExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    const customExtras = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
    // Normalize duration fields
    const rawSetupTime = schemaExtras.setup_time;
    const rawBumperTime = schemaExtras.bumper_time;
    const setupTime = (0, normalize_1.normalizeDurationString)(rawSetupTime);
    const bumperTime = (0, normalize_1.normalizeDurationString)(rawBumperTime);
    if (rawSetupTime)
        delete schemaExtras.setup_time;
    if (rawBumperTime)
        delete schemaExtras.bumper_time;
    // Build payload with normalized and remaining fields
    const record = {
        wo_desc,
        wo_type_no: { wo_type_no },
        wo_begin_dt,
        wo_end_dt,
        ...(jobNo ? { job_no: { job_no: jobNo } } : {}),
        ...(templateNo ? { wo_template_no: templateNo } : {}),
        ...(setupTime ? { setup_time: setupTime } : {}),
        ...(bumperTime ? { bumper_time: bumperTime } : {}),
        ...schemaExtras,
        ...customExtras,
    };
    const body = {
        jm_work_order: [record],
    };
    // Execute create request
    const created = await transport_1.xytechRequest.call(this, 'POST', '/JmWorkOrder', body, undefined, undefined, headers);
    return [
        {
            json: {
                ...created,
                // Debug (optional)
                // _debug_headers: headers,
                // _debug_body: body,
            },
        },
    ];
}

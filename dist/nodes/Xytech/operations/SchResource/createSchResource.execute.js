"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateSchResource = execCreateSchResource;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const saveArgument_1 = require("../../utils/headers/saveArgument");
async function execCreateSchResource(i) {
    // Core fields
    const resource_code = this.getNodeParameter('resource_code', i);
    const resource_desc = this.getNodeParameter('resource_desc', i);
    // ✅ New: Group Code (SaveArgument only)
    const group_code = this.getNodeParameter('group_code', i, '');
    // Optional custom fields
    const useCustom = this.getNodeParameter('useCustomFields', i, false);
    // Headers & potential SaveArgument from generic UI (if you enabled it)
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    // 1) If a Group Code is provided, set SaveArgument: {"GroupCode":"<code>"}
    if (group_code && group_code.trim()) {
        const groupArg = saveArgument_1.sa.groupCode(group_code.trim());
        (0, saveArgument_1.applySaveArgumentHeaders)(headers, groupArg);
    }
    // 2) If you also exposed a generic SaveArgument picker for SchResource,
    //    resolve and merge it as well (optional)
    let resolvedGenericSaveArg;
    try {
        const rawSaveArg = this.getNodeParameter('saveArgument', i, undefined);
        resolvedGenericSaveArg = (0, saveArgument_1.resolveSaveArgumentHeader)(rawSaveArg);
        if (resolvedGenericSaveArg) {
            // Merge with existing SaveArgument header if both exist
            const current = headers['SaveArgument'];
            const merged = current ? saveArgument_1.sa.combine(current, resolvedGenericSaveArg) : resolvedGenericSaveArg;
            (0, saveArgument_1.applySaveArgumentHeaders)(headers, merged);
        }
    }
    catch {
        // ignore if parameter not present
    }
    // Extract extra fields
    const schemaExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field'); // if you add schema-backed later
    const customExtras = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
    // Build body (NOTE: group_code is NOT added to the body)
    const record = {
        resource_code,
        resource_desc,
        ...schemaExtras,
        ...customExtras,
    };
    const body = {
        sch_resource: [record],
    };
    // Execute request
    try {
        const created = await transport_1.xytechRequest.call(this, 'POST', '/SchResource', body, undefined, undefined, headers);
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
    catch (err) {
        const e = err || {};
        const resp = e.response || {};
        const statusCode = resp.statusCode;
        const respHeaders = resp.headers ?? {};
        const respBody = resp.body ?? e.error ?? e.message;
        return [
            {
                json: {
                    ok: false,
                    error: String(e.message || 'Request failed'),
                    endpoint: '/SchResource',
                    statusCode,
                    _debug_requestHeaders: headers,
                    _debug_requestBody: body,
                    _debug_rawResponseHeaders: respHeaders,
                    _debug_rawResponseBody: respBody,
                },
            },
        ];
    }
}

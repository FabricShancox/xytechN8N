"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchSchResource = execPatchSchResource;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
const saveArgument_1 = require("../../utils/headers/saveArgument");
async function execPatchSchResource(i) {
    // 1) Required identifier
    const resourceCode = this.getNodeParameter('resource_code', i);
    if (!resourceCode || !resourceCode.trim()) {
        throw new Error('Resource Code (resource_code) is required.');
    }
    // 2) Optional UI toggles/params
    const useCustom = this.getNodeParameter('addCustomFields', i, false);
    // 3) Headers + SaveArgument
    const gp = this.getNodeParameter('patchParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    headers['Accept'] = headers['Accept'] || 'application/json';
    headers['Content-Type'] = 'application/json-patch+json';
    // Read the Save Argument fixedCollection and resolve to header
    let saveArgHeader;
    try {
        const rawSa = this.getNodeParameter('saveArgument', i, {});
        saveArgHeader = (0, saveArgument_1.resolveSaveArgumentHeader)(rawSa);
    }
    catch {
        // ignore; no save argument selected
    }
    if (saveArgHeader) {
        // Decides content-type (json vs json-patch+json) & sets SaveArgument
        (0, saveArgument_1.applySaveArgumentHeaders)(headers, saveArgHeader);
    }
    // 4) Query params (optional)
    const qs = {};
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 5) Collect fields to update
    const schemaUpdates = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    const customUpdates = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
    // 6) Build body (sch_resource array). Including the key can help some installs.
    const record = {
        resource_code: resourceCode,
        ...schemaUpdates,
        ...customUpdates,
    };
    const body = { sch_resource: [record] };
    // 7) Endpoint (record endpoint with natural key)
    const endpoint = `/SchResource/resource_code=${encodeURIComponent(resourceCode)}`;
    // 8) Build readable debug URL
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // 9) Execute (request full HTTP response for richer debug/status)
    try {
        const res = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, body, qs, undefined, headers, { fullResponse: true });
        const statusCode = res?.statusCode;
        const responseBody = res?.body ?? res;
        return [
            {
                json: {
                    ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                    resource_code: resourceCode,
                    endpoint,
                    statusCode,
                    // DEBUG (comment out later if desired)
                    //   _debug_requestUrl: fullUrl,
                    //   _debug_headers: headers,
                    //   _debug_qs: qs,
                    //   _debug_body: body,
                    //   _debug_saveArgument: saveArgHeader ?? null,
                    //   _debug_rawResponseHeaders: (res as any)?.headers ?? {},
                    //   _debug_rawResponseBody: responseBody,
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
                    resource_code: resourceCode,
                    endpoint,
                    statusCode,
                    // DEBUG
                    _debug_requestUrl: fullUrl,
                    _debug_headers: headers,
                    _debug_qs: qs,
                    _debug_body: body,
                    _debug_saveArgument: saveArgHeader ?? null,
                    _debug_rawResponseHeaders: respHeaders,
                    _debug_rawResponseBody: respBody,
                },
            },
        ];
    }
}

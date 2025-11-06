"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchSysAddress = execPatchSysAddress;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
const saveArgument_1 = require("../../utils/headers/saveArgument");
const normalize_1 = require("../../utils/parameters/normalize");
async function execPatchSysAddress(i) {
    // 1) Required identifier (ALWAYS UPPERCASE)
    const listId = (0, normalize_1.normalizeRequiredUpper)(this.getNodeParameter('list_id', i), 'list_id');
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
    // 6) Build body (sys_phone_list array). Including the key can help some installs.
    const record = {
        list_id: listId, // uppercase id
        ...schemaUpdates,
        ...customUpdates,
    };
    const body = { sys_phone_list: [record] };
    // 7) Endpoint (record endpoint with natural key)
    const endpoint = `/SysAddress/list_id=${encodeURIComponent(listId)}`;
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
                    list_id: listId,
                    endpoint,
                    statusCode,
                    // DEBUG (comment back in if needed)
                    // _debug_requestUrl: fullUrl,
                    // _debug_headers: headers,
                    // _debug_qs: qs,
                    // _debug_body: body,
                    // _debug_saveArgument: saveArgHeader ?? null,
                    // _debug_rawResponseHeaders: (res as any)?.headers ?? {},
                    // _debug_rawResponseBody: responseBody,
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
                    list_id: listId,
                    endpoint,
                    statusCode,
                    // DEBUG
                    // _debug_requestUrl: fullUrl,
                    // _debug_headers: headers,
                    // _debug_qs: qs,
                    // _debug_body: body,
                    // _debug_saveArgument: saveArgHeader ?? null,
                    // _debug_rawResponseHeaders: respHeaders,
                    // _debug_rawResponseBody: respBody,
                },
            },
        ];
    }
}

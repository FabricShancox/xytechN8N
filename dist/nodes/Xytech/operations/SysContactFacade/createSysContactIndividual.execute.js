"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateSysContactIndividual = execCreateSysContactIndividual;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const safe_1 = require("../../utils/parameters/safe");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
function mergeFixedCollectionToMap(coll, entryGroupKey) {
    const out = {};
    if (!coll || typeof coll !== 'object')
        return out;
    const entries = (coll[entryGroupKey] ?? []);
    for (const e of entries) {
        const key = (0, safe_1.toStringSafe)(e.name ?? e.field);
        if (!key)
            continue;
        out[key] = e.value;
    }
    return out;
}
async function execCreateSysContactIndividual(i) {
    // Core fields
    const firstName = (0, safe_1.toStringSafe)(this.getNodeParameter('first_name', i, ''));
    const lastName = (0, safe_1.toStringSafe)(this.getNodeParameter('last_name', i, ''));
    if (!firstName && !lastName) {
        throw new Error('Provide at least one of First Name or Last Name to create an individual contact.');
    }
    const listIdParam = (0, safe_1.toStringSafe)(this.getNodeParameter('list_id', i, ''));
    const displayName = (0, safe_1.toStringSafe)(this.getNodeParameter('display_name', i, ''));
    // Toggles
    const createUser = this.getNodeParameter('createUserProfile', i, true);
    const createEmployee = this.getNodeParameter('createEmployeeProfile', i, false);
    // Headers
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    if (!headers['Content-Type'])
        headers['Content-Type'] = 'application/json';
    if (!headers['Accept'])
        headers['Accept'] = 'application/json';
    // Contact-level extras (schema-driven & manual)
    let contactExtras = {};
    try {
        contactExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    }
    catch { }
    try {
        const manual = mergeFixedCollectionToMap(this.getNodeParameter('additionalFields', i, {}) || {}, 'field');
        contactExtras = { ...contactExtras, ...manual };
    }
    catch { }
    // Effective IDs
    const effectiveListId = listIdParam || '-1';
    // Base record
    const record = {
        list_id: { list_id: effectiveListId },
        list_type: 'I',
        ...(firstName ? { first_name: firstName } : {}),
        ...(lastName ? { last_name: lastName } : {}),
        ...(displayName ? { display_name: displayName } : {}),
        include_employee: createEmployee ? 'Y' : 'N',
        include_resource: 'N',
        include_customer: 'N',
        include_vendor: 'N',
        include_user: createUser ? 'Y' : 'N',
        ...contactExtras,
    };
    // ---- sys_user (include user_id and sys_user_default when user toggle is ON) ----
    if (createUser) {
        const userIdRaw = (0, safe_1.toStringSafe)(this.getNodeParameter('user_id', i, ''));
        const resolvedUserId = userIdRaw || effectiveListId;
        // additional user fields (optional)
        let userExtras = {};
        try {
            userExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'userAdditionalFields', 'field');
        }
        catch { }
        try {
            const manualUser = mergeFixedCollectionToMap(this.getNodeParameter('userAdditionalFields', i, {}) || {}, 'field');
            userExtras = { ...userExtras, ...manualUser };
        }
        catch { }
        record.sys_user = [
            {
                user_id: { user_id: resolvedUserId },
                sys_user_default: [
                    {
                        list_id: { list_id: effectiveListId }, // ✅ matches the selected/derived list_id
                        division_no: { division_no: null }
                    },
                ],
                ...userExtras,
            },
        ];
    }
    // ---- employee (employee fields go at the root level when toggle is ON) ----
    if (createEmployee) {
        let empExtras = {};
        try {
            empExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'employeeAdditionalFields', 'field');
        }
        catch { }
        try {
            const manualEmp = mergeFixedCollectionToMap(this.getNodeParameter('employeeAdditionalFields', i, {}) || {}, 'field');
            empExtras = { ...empExtras, ...manualEmp };
        }
        catch { }
        Object.assign(record, empExtras);
    }
    const body = { sys_phone_list: [record] };
    const endpoint = '/SysContactFacade';
    const requestUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, {});
    try {
        const resp = await transport_1.xytechRequest.call(this, 'POST', endpoint, body, undefined, 60000, headers, { fullResponse: true });
        const responseBody = resp?.body ?? null;
        const responseHeaders = resp?.headers ?? {};
        const statusCode = resp?.statusCode;
        return [
            {
                json: {
                    ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                    data: responseBody,
                    meta: { statusCode, headers: responseHeaders },
                    _debug: {
                        requestUrl,
                        requestHeaders: headers,
                        requestBody: body,
                        responseHeaders,
                        responseStatus: statusCode,
                        rawResponse: resp,
                    },
                },
            },
        ];
    }
    catch (err) {
        const eResp = err?.response || {};
        return [
            {
                json: {
                    ok: false,
                    error: String(err?.message || 'Request failed'),
                    meta: {
                        statusCode: eResp?.statusCode,
                        headers: eResp?.headers ?? {},
                    },
                    _debug: {
                        requestUrl,
                        requestHeaders: headers,
                        requestBody: body,
                        responseHeaders: eResp?.headers ?? {},
                        responseStatus: eResp?.statusCode,
                        responseBody: eResp?.body ?? null,
                        stack: err?.stack,
                    },
                },
            },
        ];
    }
}

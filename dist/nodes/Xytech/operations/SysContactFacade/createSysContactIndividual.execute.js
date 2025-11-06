"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateSysContactIndividual = execCreateSysContactIndividual;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const safe_1 = require("../../utils/parameters/safe");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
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
    // Effective IDs
    const effectiveListId = (listIdParam ? listIdParam.toUpperCase() : '-1');
    // Base record (no additional-fields merging)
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
    };
    // ---- sys_user (always user_id = list_id; include sys_user_default with matching list_id) ----
    if (createUser) {
        record.sys_user = [
            {
                user_id: { user_id: effectiveListId },
                sys_user_default: [
                    {
                        list_id: { list_id: effectiveListId },
                        division_no: { division_no: null }
                    },
                ],
            },
        ];
    }
    // ---- Employee ----
    // With the Employee “additional fields” UI removed, we do NOT add any employee fields.
    // The toggle only sets include_employee="Y" above; nothing else is sent.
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

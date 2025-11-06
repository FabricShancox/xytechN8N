// src/nodes/Xytech/operations/SysContactFacade/createSysContactIndividual.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { toStringSafe } from '../../utils/parameters/safe';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execCreateSysContactIndividual(
    this: IExecuteFunctions,
    i: number,
): Promise<INodeExecutionData[]> {
    // Core fields
    const firstName = toStringSafe(this.getNodeParameter('first_name', i, ''));
    const lastName = toStringSafe(this.getNodeParameter('last_name', i, ''));
    if (!firstName && !lastName) {
        throw new Error('Provide at least one of First Name or Last Name to create an individual contact.');
    }

    const listIdParam = toStringSafe(this.getNodeParameter('list_id', i, ''));
    const displayName = toStringSafe(this.getNodeParameter('display_name', i, ''));

    // Toggles
    const createUser = this.getNodeParameter('createUserProfile', i, true) as boolean;
    const createEmployee = this.getNodeParameter('createEmployeeProfile', i, false) as boolean;

    // Headers
    const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
    const headers = buildHeaders(gp) as Record<string, string>;
    if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
    if (!headers['Accept']) headers['Accept'] = 'application/json';

    // Effective IDs
const effectiveListId = (listIdParam ? listIdParam.toUpperCase() : '-1');

    // Base record (no additional-fields merging)
    const record: IDataObject = {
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
        (record as any).sys_user = [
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

    const body: IDataObject = { sys_phone_list: [record] };
    const endpoint = '/SysContactFacade';
    const requestUrl = await getFullDebugUrl.call(this, endpoint, {} as IDataObject);

    try {
        const resp = await xytechRequest.call(
            this,
            'POST',
            endpoint,
            body,
            undefined,
            60000,
            headers,
            { fullResponse: true },
        );

        const responseBody = (resp as any)?.body ?? null;
        const responseHeaders = (resp as any)?.headers ?? {};
        const statusCode = (resp as any)?.statusCode;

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
    } catch (err: any) {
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
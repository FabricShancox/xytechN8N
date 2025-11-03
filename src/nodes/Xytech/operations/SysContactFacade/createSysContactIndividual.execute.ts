// src/nodes/Xytech/operations/SysContactFacade/createSysContactIndividual.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { toStringSafe } from '../../utils/parameters/safe';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

function mergeFixedCollectionToMap(coll: any, entryGroupKey: string): IDataObject {
  const out: IDataObject = {};
  if (!coll || typeof coll !== 'object') return out;
  const entries = (coll[entryGroupKey] ?? []) as Array<{ name?: string; field?: string; value?: any }>;
  for (const e of entries) {
    const key = toStringSafe((e as any).name ?? (e as any).field);
    if (!key) continue;
    out[key] = (e as any).value;
  }
  return out;
}

export async function execCreateSysContactIndividual(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // Core fields
  const firstName = toStringSafe(this.getNodeParameter('first_name', i, ''));
  const lastName  = toStringSafe(this.getNodeParameter('last_name',  i, ''));
  if (!firstName && !lastName) {
    throw new Error('Provide at least one of First Name or Last Name to create an individual contact.');
  }

  const listIdParam = toStringSafe(this.getNodeParameter('list_id', i, ''));
  const displayName = toStringSafe(this.getNodeParameter('display_name', i, ''));

  // Toggles
  const createUser     = this.getNodeParameter('createUserProfile', i, true) as boolean;
  const createEmployee = this.getNodeParameter('createEmployeeProfile', i, false) as boolean;

  // Headers
  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;
  if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (!headers['Accept']) headers['Accept'] = 'application/json';

  // Contact-level extras (schema-driven & manual)
  let contactExtras: IDataObject = {};
  try { contactExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field'); } catch {}
  try {
    const manual = mergeFixedCollectionToMap(
      (this.getNodeParameter('additionalFields', i, {}) as IDataObject) || {},
      'field',
    );
    contactExtras = { ...contactExtras, ...manual };
  } catch {}

  // Effective IDs
  const effectiveListId = listIdParam || '-1';

  // Base record
  const record: IDataObject = {
    list_id: { list_id: effectiveListId },
    list_type: 'I',
    ...(firstName ? { first_name: firstName } : {}),
    ...(lastName  ? { last_name:  lastName  } : {}),
    ...(displayName ? { display_name: displayName } : {}),
    include_employee: createEmployee ? 'Y' : 'N',
    include_resource: 'N',
    include_customer: 'N',
    include_vendor:   'N',
    include_user:     createUser ? 'Y' : 'N',
    ...contactExtras,
  };

  // ---- sys_user (include user_id and sys_user_default when user toggle is ON) ----
  if (createUser) {
    const userIdRaw = toStringSafe(this.getNodeParameter('user_id', i, ''));
    const resolvedUserId = userIdRaw || effectiveListId;

    // additional user fields (optional)
    let userExtras: IDataObject = {};
    try {
      userExtras = extractFieldsToMap.call(this, i, 'userAdditionalFields', 'field');
    } catch {}
    try {
      const manualUser = mergeFixedCollectionToMap(
        (this.getNodeParameter('userAdditionalFields', i, {}) as IDataObject) || {},
        'field',
      );
      userExtras = { ...userExtras, ...manualUser };
    } catch {}

    (record as any).sys_user = [
      {
        user_id: { user_id: resolvedUserId },
        sys_user_default: [
          {
            list_id: { list_id: effectiveListId }, // ✅ matches the selected/derived list_id
            division_no: {division_no: null}
          },
        ],
        ...userExtras,
      },
    ];
  }

  // ---- employee (employee fields go at the root level when toggle is ON) ----
  if (createEmployee) {
    let empExtras: IDataObject = {};
    try { empExtras = extractFieldsToMap.call(this, i, 'employeeAdditionalFields', 'field'); } catch {}
    try {
      const manualEmp = mergeFixedCollectionToMap(
        (this.getNodeParameter('employeeAdditionalFields', i, {}) as IDataObject) || {},
        'field',
      );
      empExtras = { ...empExtras, ...manualEmp };
    } catch {}
    Object.assign(record, empExtras);
  }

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
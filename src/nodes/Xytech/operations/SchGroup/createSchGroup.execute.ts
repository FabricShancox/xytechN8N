// src/nodes/Xytech/operations/SchGroup/createSchGroup.execute.ts
import type { IExecuteFunctions, INodeExecutionData, IDataObject } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { applySaveArgumentHeaders, sa, resolveSaveArgumentHeader } from '../../utils/headers/saveArgument';

export async function execCreateSchGroup(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // Core fields
  const group_code = this.getNodeParameter('group_code', i) as string;
  const group_desc = this.getNodeParameter('group_desc', i) as string;

  // Optional custom fields
  const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;

  // Headers & potential SaveArgument from generic UI (if you enabled it)
  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;

  // 1) If a Group Code is provided, set SaveArgument: {"GroupCode":"<code>"}
  if (group_code && group_code.trim()) {
    const groupArg = sa.groupCode(group_code.trim());
    applySaveArgumentHeaders(headers, groupArg);
  }

  // 2) If you also exposed a generic SaveArgument picker for Schgroup,
  //    resolve and merge it as well (optional)
  let resolvedGenericSaveArg: string | undefined;
  try {
    const rawSaveArg = this.getNodeParameter('saveArgument', i, undefined);
    resolvedGenericSaveArg = resolveSaveArgumentHeader(rawSaveArg);
    if (resolvedGenericSaveArg) {
      // Merge with existing SaveArgument header if both exist
      const current = headers['SaveArgument'] as string | undefined;
      const merged = current ? sa.combine(current, resolvedGenericSaveArg) : resolvedGenericSaveArg;
      applySaveArgumentHeaders(headers, merged);
    }
  } catch {
    // ignore if parameter not present
  }

  // Extract extra fields
  const schemaExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field'); // if you add schema-backed later
  const customExtras = useCustom ? extractFieldsToMap.call(this, i, 'customFields', 'name') : {};

  // Build body (NOTE: group_code is NOT added to the body)
  const record: IDataObject = {
    group_code,
    group_desc,
    ...schemaExtras,
    ...customExtras,
  };

  const body: IDataObject = {
    sch_group: [record],
  };

  // Execute request
  try {
    const created = await xytechRequest.call(this, 'POST', '/SchGroup', body, undefined, undefined, headers);
    return [
      {
        json: {
          ...(created as IDataObject),
          // Debug (optional)
          // _debug_headers: headers,
          // _debug_body: body,
        },
      },
    ];
  } catch (err) {
    const e: any = err || {};
    const resp = e.response || {};
    const statusCode = resp.statusCode;
    const respHeaders = resp.headers ?? {};
    const respBody = resp.body ?? e.error ?? e.message;

    return [
      {
        json: {
          ok: false,
          error: String(e.message || 'Request failed'),
          endpoint: '/SchGroup',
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
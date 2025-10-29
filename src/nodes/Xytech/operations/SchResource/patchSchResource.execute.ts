// src/nodes/Xytech/operations/SchResource/patchSchResource.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { applyCustomParams } from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';
import { resolveSaveArgumentHeader, applySaveArgumentHeaders } from '../../utils/headers/saveArgument';

export async function execPatchSchResource(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // 1) Required identifier
  const resourceCode = this.getNodeParameter('resource_code', i) as string;
  if (!resourceCode || !resourceCode.trim()) {
    throw new Error('Resource Code (resource_code) is required.');
  }

  // 2) Optional UI toggles/params
  const useCustom = this.getNodeParameter('addCustomFields', i, false) as boolean;

  // 3) Headers + SaveArgument
  const gp = (this.getNodeParameter('patchParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;
  headers['Accept'] = headers['Accept'] || 'application/json';
  headers['Content-Type'] = 'application/json-patch+json'; 
  // Read the Save Argument fixedCollection and resolve to header
  let saveArgHeader: string | undefined;
  try {
    const rawSa = this.getNodeParameter('saveArgument', i, {}) as IDataObject;
    saveArgHeader = resolveSaveArgumentHeader(rawSa);
  } catch {
    // ignore; no save argument selected
  }
  if (saveArgHeader) {
    // Decides content-type (json vs json-patch+json) & sets SaveArgument
    applySaveArgumentHeaders(headers, saveArgHeader);
  }

  // 4) Query params (optional)
  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  // 5) Collect fields to update
  const schemaUpdates = extractFieldsToMap.call(this, i, 'additionalFields', 'field');
  const customUpdates = useCustom ? extractFieldsToMap.call(this, i, 'customFields', 'name') : {};

  // 6) Build body (sch_resource array). Including the key can help some installs.
  const record: IDataObject = {
    resource_code: resourceCode,
    ...schemaUpdates,
    ...customUpdates,
  };
  const body: IDataObject = { sch_resource: [record] };

  // 7) Endpoint (record endpoint with natural key)
  const endpoint = `/SchResource/resource_code=${encodeURIComponent(resourceCode)}`;

  // 8) Build readable debug URL
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 9) Execute (request full HTTP response for richer debug/status)
  try {
    const res = await xytechRequest.call(
      this,
      'PATCH',
      endpoint,
      body,
      qs,
      undefined,
      headers,
      { fullResponse: true },
    );

    const statusCode = (res as any)?.statusCode as number | undefined;
    const responseBody = (res as any)?.body ?? res;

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
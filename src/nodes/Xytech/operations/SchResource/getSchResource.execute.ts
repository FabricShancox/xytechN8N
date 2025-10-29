// src/nodes/Xytech/operations/SchResource/getSchResource.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { schResourceFields } from '../../schemas/SchResource.fields';
import {
  applyCustomParams,
  buildResultColumnsRecord,
  mapIncludeIgnore,
} from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetSchResource(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // 1) Identifier
  const resourceCode = this.getNodeParameter('resource_code', i) as string;
  if (!resourceCode || !resourceCode.trim()) {
    throw new Error('Resource Code (resource_code) is required.');
  }

  // 2) Grouped get-record params (alternate/null handling, result columns, custom headers/qs)
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) as IDataObject) || {};

  const RESOURCE_KEY = 'sch_resource';
  const VALID_FIELDS_SET = new Set(schResourceFields);

  // 3) Query string base
  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // 4) Result columns via builder first (grouped → top-level fallback)
  let rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, 'getRecordParameters.');
  if (!rc) rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, '');

  // Also capture mode/custom (for debug)
  let rcMode: string | undefined;
  try { rcMode = this.getNodeParameter('getRecordParameters.resultColumnsMode', i, undefined) as string; } catch {/* ignore */}
  if (!rcMode) {
    try { rcMode = this.getNodeParameter('resultColumnsMode', i, undefined) as string; } catch {/* ignore */}
  }
  let rcCustomGroup: any;
  try { rcCustomGroup = this.getNodeParameter('getRecordParameters.resultColumnsCustom', i, undefined); } catch {/* ignore */}
  let rcCustomTop: any;
  try { rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined); } catch {/* ignore */}

  // Fallback to custom JSON if builder produced nothing
  if (!rc) {
    const candidate = rcCustomGroup ?? rcCustomTop;
    if (candidate !== undefined && candidate !== null && candidate !== '') {
      let s: string | undefined;
      if (typeof candidate === 'object') {
        try { s = JSON.stringify(candidate); } catch {/* ignore */}
      } else {
        s = String(candidate);
        // If it looks URL-encoded, decode first
        if (/%7B|%5B/i.test(s)) {
          try { s = decodeURIComponent(s); } catch {/* ignore */}
        }
      }
      if (s) rc = s;
    }
  }

  // Pick a single parameter name for RC; default for record endpoints = resultColumns
  let rcParamName: string | undefined;
  try { rcParamName = this.getNodeParameter('getRecordParameters.resultColumnsParamName', i, undefined) as string; } catch {/* ignore */}
  if (!rcParamName) {
    try { rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined) as string; } catch {/* ignore */}
  }
  rcParamName = (rcParamName && String(rcParamName).trim()) || 'resultColumns';

  if (rc) {
    (qs as any)[rcParamName] = rc;
    // Clean up legacy aliases to avoid duplication
    delete (qs as any).resultcolumns;
    delete (qs as any).fields;
    delete (qs as any).select;
    if (rcParamName !== 'resultColumns') delete (qs as any).resultColumns;
  }

  // 5) Apply any ad-hoc custom query params the user added
  applyCustomParams(gp, qs);

  // 6) Headers (includes SaveArgument + custom headers via your UI)
  const headers = buildHeaders(gp) as Record<string, string>;

  // 7) Endpoint (record)
  const endpoint = `/SchResource/resource_code=${encodeURIComponent(resourceCode)}`;

  // 8) Human-readable full URL for debug
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 9) Execute request
  const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);

  // 10) Normalize output (transport returns parsed body)
  const body = Array.isArray(res) ? res : [res];

  return body.map((r) => ({
    json: {
      ...(r as IDataObject),
      // DEBUG (uncomment as needed)
      // _debug_requestUrl: fullUrl,
      // _debug_resultColumnsRaw: rc ?? null,
      // _debug_rcParamName: rcParamName,
      // _debug_qs: qs,
      // _debug_rcMode: rcMode ?? null,
      // _debug_customGroup: rcCustomGroup ?? null,
      // _debug_customTop: rcCustomTop ?? null,
    },
  }));
}
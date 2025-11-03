// src/nodes/Xytech/operations/SysUser/getSysUser.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { sysUserFields } from '../../schemas/SysUser.fields';
import {
  applyCustomParams,
  buildResultColumnsRecord,
  mapIncludeIgnore,
} from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetSysUser(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // 1) Identifier — prefer user_id, allow fallback to list_id if your description supports it
  let userId: string | undefined;
  try { userId = (this.getNodeParameter('user_id', i) as string) || undefined; } catch {}
  if (!userId) {
    try { userId = (this.getNodeParameter('list_id', i) as string) || undefined; } catch {}
  }
  if (!userId || !userId.trim()) {
    throw new Error('User ID (user_id) is required.');
  }

  // 2) Grouped get-record params (alternate/null handling, result columns, custom headers/qs)
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) as IDataObject) || {};

  const RESOURCE_KEY = 'sys_user';
  const VALID_FIELDS_SET = new Set(sysUserFields);

  // 3) Query string base
  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // 4) Result columns via builder first (grouped → top-level fallback)
  let rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, 'getRecordParameters.');
  if (!rc) rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, '');

  // Capture mode/custom for debugging
  let rcMode: string | undefined;
  try { rcMode = this.getNodeParameter('getRecordParameters.resultColumnsMode', i, undefined) as string; } catch {}
  if (!rcMode) {
    try { rcMode = this.getNodeParameter('resultColumnsMode', i, undefined) as string; } catch {}
  }
  let rcCustomGroup: any;
  try { rcCustomGroup = this.getNodeParameter('getRecordParameters.resultColumnsCustom', i, undefined); } catch {}
  let rcCustomTop: any;
  try { rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined); } catch {}

  // Fallback to custom JSON if builder produced nothing
  if (!rc) {
    const candidate = rcCustomGroup ?? rcCustomTop;
    if (candidate !== undefined && candidate !== null && candidate !== '') {
      let s: string | undefined;
      if (typeof candidate === 'object') {
        try { s = JSON.stringify(candidate); } catch {}
      } else {
        s = String(candidate);
        if (/%7B|%5B/i.test(s)) {
          try { s = decodeURIComponent(s); } catch {}
        }
      }
      if (s) rc = s;
    }
  }

  // Pick parameter name for RC (default = resultColumns)
  let rcParamName: string | undefined;
  try { rcParamName = this.getNodeParameter('getRecordParameters.resultColumnsParamName', i, undefined) as string; } catch {}
  if (!rcParamName) {
    try { rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined) as string; } catch {}
  }
  rcParamName = (rcParamName && String(rcParamName).trim()) || 'resultColumns';

  if (rc) {
    (qs as any)[rcParamName] = rc;
    delete (qs as any).resultcolumns;
    delete (qs as any).fields;
    delete (qs as any).select;
    if (rcParamName !== 'resultColumns') delete (qs as any).resultColumns;
  }

  // 5) Apply ad-hoc custom query params
  applyCustomParams(gp, qs);

  // 6) Headers
  const headers = buildHeaders(gp) as Record<string, string>;

  // 7) Endpoint (record)
  const endpoint = `/SysUser/user_id=${encodeURIComponent(userId)}`;

  // 8) Full URL (debug)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 9) Execute
  const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);

  // 10) Normalize output
  const body = Array.isArray(res) ? res : [res];

  return body.map((r) => ({
    json: {
      ...(r as IDataObject),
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
// src/nodes/Xytech/operations/JmWoTransaction/getJmWoTransaction.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { jmWoTransactionFields } from '../../schemas/JmWoTransaction.fields';

import {
  applyCustomParams,
  buildResultColumnsRecord,
  mapIncludeIgnore,
} from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetJmWoTransaction(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // 1) Required identifiers
const woNoSeqRaw = this.getNodeParameter('wo_no_seq', i);
const trxNoRaw = this.getNodeParameter('trx_no', i);

const woNoSeq = (typeof woNoSeqRaw === 'string' ? woNoSeqRaw : String(woNoSeqRaw ?? '')).trim();
const trxNo = (typeof trxNoRaw === 'string' ? trxNoRaw : String(trxNoRaw ?? '')).trim();

if (!woNoSeq) throw new Error('Work Order No/Seq (wo_no_seq) is required.');
if (!trxNo) throw new Error('Transaction No (trx_no) is required.');

  // 2) Grouped optional params
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) as IDataObject) || {};

  const RESOURCE_KEY = 'jm_wo_transaction';
  const VALID_FIELDS_SET = new Set(jmWoTransactionFields);

  // 3) Build querystring
  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // 4) Result Columns (builder → top-level fallback → custom JSON)
  let rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, 'getRecordParameters.');
  if (!rc) rc = buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, '');

  // capture mode/custom for debug if you want
  let rcMode: string | undefined;
  try { rcMode = this.getNodeParameter('getRecordParameters.resultColumnsMode', i, undefined) as string; } catch { /* noop */ }
  if (!rcMode) {
    try { rcMode = this.getNodeParameter('resultColumnsMode', i, undefined) as string; } catch { /* noop */ }
  }
  let rcCustomGroup: any;
  try { rcCustomGroup = this.getNodeParameter('getRecordParameters.resultColumnsCustom', i, undefined); } catch { /* noop */ }
  let rcCustomTop: any;
  try { rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined); } catch { /* noop */ }

  // If builder produced nothing, accept a raw custom JSON string/object
  if (!rc) {
    const candidate = rcCustomGroup ?? rcCustomTop;
    if (candidate !== undefined && candidate !== null && candidate !== '') {
      let s: string | undefined;
      if (typeof candidate === 'object') {
        try { s = JSON.stringify(candidate); } catch { /* noop */ }
      } else {
        s = String(candidate);
        // If URL-encoded, decode first
        if (/%7B|%5B/i.test(s)) {
          try { s = decodeURIComponent(s); } catch { /* noop */ }
        }
      }
      if (s) rc = s;
    }
  }

  // Prefer a single param name; default for record endpoints = 'resultColumns'
  let rcParamName: string | undefined;
  try { rcParamName = this.getNodeParameter('getRecordParameters.resultColumnsParamName', i, undefined) as string; } catch { /* noop */ }
  if (!rcParamName) {
    try { rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined) as string; } catch { /* noop */ }
  }
  rcParamName = (rcParamName && String(rcParamName).trim()) || 'resultColumns';

  if (rc) {
    (qs as any)[rcParamName] = rc;
    // Clean aliases to avoid duplicates
    delete (qs as any).resultcolumns;
    delete (qs as any).fields;
    delete (qs as any).select;
    if (rcParamName !== 'resultColumns') delete (qs as any).resultColumns;
  }

  // 5) Merge ad-hoc custom query params
  applyCustomParams(gp, qs);

  // 6) Headers (SaveArgument/custom headers supported via buildHeaders)
  const headers = buildHeaders(gp) as Record<string, string>;

  // 7) Endpoint (nested record path)
  const endpoint =
    `/JmWoTransaction/wo_no_seq=${encodeURIComponent(woNoSeq)}` +
    `/jm_wo_transaction/trx_no=${encodeURIComponent(trxNo)}`;

  // 8) Debug URL
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 9) Execute (transport returns parsed body)
  const res = await xytechRequest.call(
    this,
    'GET',
    endpoint,
    undefined,
    qs,
    undefined,
    headers,
  );

  // 10) Normalize to array for n8n
  const body = Array.isArray(res) ? res : [res];

  return body.map((r) => ({
    json: {
      ...(r as IDataObject),
      // --- DEBUG (uncomment if needed) ---
      // _debug_requestUrl: fullUrl,
      // _debug_rcParamName: rcParamName,
      // _debug_resultColumnsRaw: rc ?? null,
      // _debug_qs: qs,
      // _debug_rcMode: rcMode ?? null,
      // _debug_customGroup: rcCustomGroup ?? null,
      // _debug_customTop: rcCustomTop ?? null,
    },
  }));
}
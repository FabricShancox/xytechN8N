import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

// schema
import { jmWorkOrderFields } from '../../schemas/JmWorkOrder.fields';

// params
import { applyCustomParams, mapIncludeIgnore } from '../../utils/parameters';
import { processResultColumns } from '../../utils/parameters/normalizeResultColumns';

// headers
import { buildHeaders } from '../../utils/headers';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetWorkOrder(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const woNoSeq = this.getNodeParameter('wo_no_seq', i) as string;
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {}) as IDataObject;

  const RESOURCE_KEY = 'jm_work_order';
  const VALID_FIELDS_SET = new Set(jmWorkOrderFields);

  // base qs
  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // 1) Centralized result columns (grouped → top-level; custom fallback; returns RAW JSON)
  const { rc, rcParamName, debugMeta } = processResultColumns.call(
    this,
    i,
    'getRecordParameters',
    'getRecord',
    RESOURCE_KEY,
    VALID_FIELDS_SET,
  );

  // 2) Apply any extra (custom) params
  applyCustomParams(gp, qs);

  // 3) Use a single param name and remove unchosen aliases
  if (rc) {
    (qs as any)[rcParamName] = rc;
    const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
    for (const key of aliases) {
      if (key !== rcParamName) delete (qs as any)[key];
    }
  }

  const headers = buildHeaders(gp);

  // endpoint (no manual query string here)
  const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;

  // Readable debug URL
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // Execute (transport returns parsed BODY)
  const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);

  const arr = Array.isArray(res) ? res : [res];
  return arr.map((r) => ({
    json: {
      ...(r as IDataObject),

      // DEBUG (comment/remove later)
    //   _debug_requestUrl: fullUrl,
    //   _debug_resultColumnsRaw: rc ?? null,
    //   _debug_rcParamName: rcParamName,
    //   _debug_qs: JSON.stringify(qs),
    //   _debug_meta: debugMeta,
    },
  }));
}
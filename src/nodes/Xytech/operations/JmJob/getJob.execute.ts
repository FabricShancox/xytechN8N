import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

// schema
import { jmJobFields } from '../../schemas/JmJob.fields';

// params
import { applyCustomParams, mapIncludeIgnore } from '../../utils/parameters';
import { processResultColumns } from '../../utils/parameters/normalizeResultColumns';

// headers
import { buildHeaders } from '../../utils/headers';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const jobNo = this.getNodeParameter('job_no', i) as string;
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {}) as IDataObject;

  const RESOURCE_KEY = 'jm_job';
  const VALID_FIELDS_SET = new Set(jmJobFields);

  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // 1) Centralized result columns (RAW JSON, not encoded)
  const { rc, rcParamName, debugMeta } = processResultColumns.call(
    this,
    i,
    'getRecordParameters',
    'getRecord',
    RESOURCE_KEY,
    VALID_FIELDS_SET,
  );

  // 2) Apply any additional custom params first
  applyCustomParams(gp, qs);

  // 3) Use a single param name, avoid duplicates
if (rc) {
  (qs as any)[rcParamName] = rc;

  // Remove only the aliases we did NOT choose
  const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
  for (const key of aliases) {
    if (key !== rcParamName) {
      delete (qs as any)[key];
    }
  }
}

  const headers = buildHeaders(gp);
  const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;

  // Debug URL (readable)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // Execute (transport returns parsed BODY)
  const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
  const arr = Array.isArray(res) ? res : [res];

  return arr.map((r) => ({
    json: {
      ...(r as IDataObject),

      // DEBUG (comment out later)
      // _debug_requestUrl: fullUrl,
      // _debug_resultColumnsRaw: rc ?? null,
      // _debug_rcParamName: rcParamName,
      // _debug_qs: JSON.stringify(qs),
      // _debug_meta: debugMeta,
    },
  }));
}
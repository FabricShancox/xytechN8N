import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

// schema (for builder sanitization)
import { jmJobFields } from '../../schemas/JmJob.fields';

// params
import {
  applyCustomParams,
  applySort,
  buildQueryFromBuilder,
  normalizeCustomQuery,
  mapIncludeIgnore,
} from '../../utils/parameters';
import { processResultColumns } from '../../utils/parameters/normalizeResultColumns';

// headers
import { buildHeaders } from '../../utils/headers';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execGetJobList(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const pageSize = this.getNodeParameter('listPageSize', i) as number;
  const page = this.getNodeParameter('listPage', i) as number;
  const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false) as boolean;
  const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {}) as IDataObject;

  const RESOURCE_KEY = 'jm_job';
  const VALID_FIELDS_SET = new Set(jmJobFields);

  // Base qs
  const qs: IDataObject = { pageSize, page };
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // Query construction
  if (useCustomQuery) {
    const custom = this.getNodeParameter('listQueryCustom', i) as unknown;
    qs.query = normalizeCustomQuery(custom);
  } else {
    const builderRoot = (this.getNodeParameter('listQueryBuilder', i, {}) as IDataObject);
    const conds = (builderRoot?.condition as IDataObject[]) || [];
    qs.query = buildQueryFromBuilder(conds as any);
  }
  if (!qs.query) delete (qs as any).query;

  // Sort
  applySort(gp, qs);

  // Centralized resultColumns (builder → top-level; custom fallback; RAW JSON)
  const { rc, rcParamName, debugMeta } = processResultColumns.call(
    this,
    i,
    'getListParameters',
    'getList',
    RESOURCE_KEY,
    VALID_FIELDS_SET,
  );

  // Extra custom params
  applyCustomParams(gp, qs);

  // Use a single param name, avoid duplicates
  if (rc) {
    (qs as any)[rcParamName] = rc;
    const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
    for (const key of aliases) {
      if (key !== rcParamName) delete (qs as any)[key];
    }
  }

  const headers = buildHeaders(gp);
  const endpoint = '/JmJobList';

  // Debug URL (readable)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // Execute (transport returns parsed BODY)
  const res = await xytechRequest.call(
    this,
    'GET',
    endpoint,
    undefined,
    qs,
    undefined,
    headers,
    { fullResponse: true },

  );

  const body = res as any;
  const arr = Array.isArray(body) ? body : [body];

  return arr.map((r) => ({
    json: {
      data: r,
      meta: {
        // populate if you later switch transport to return full response
        headers: {},
        statusCode: undefined as unknown as number | undefined,
      },
      // DEBUG (comment/remove later)
      // _debug_requestUrl: fullUrl,
      // _debug_resultColumnsRaw: rc ?? null,
      // _debug_rcParamName: rcParamName,
      // _debug_qs: JSON.stringify(qs),
      // _debug_meta: debugMeta,
    },
  }));
}
// src/nodes/Xytech/operations/JmWoTransaction/getJmWoTransactionList.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

// schema
import { jmWoTransactionFields } from '../../schemas/JmWoTransaction.fields';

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

export async function execGetJmWoTransactionList(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  const pageSize = this.getNodeParameter('listPageSize', i) as number;
  const page = this.getNodeParameter('listPage', i) as number;
  const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false) as boolean;

  const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {}) as IDataObject;

  const RESOURCE_KEY = 'jm_wo_transaction';
  const VALID_FIELDS_SET = new Set(jmWoTransactionFields);

  // ── Base qs
  const qs: IDataObject = { pageSize, page };
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // ── Query
  if (useCustomQuery) {
    const custom = this.getNodeParameter('listQueryCustom', i) as unknown;
    qs.query = normalizeCustomQuery(custom);
  } else {
    const builderRoot = (this.getNodeParameter('listQueryBuilder', i, {}) as IDataObject);
    const conds = (builderRoot?.condition as IDataObject[]) || [];
    qs.query = buildQueryFromBuilder(conds as any);
  }
  if (!qs.query) delete (qs as any).query;

  // ── Sort & extra params
  applySort(gp, qs);
  applyCustomParams(gp, qs);

  // ── resultColumns (builder → top-level; custom fallback; RAW JSON)
  const { rc, rcParamName, debugMeta } = processResultColumns.call(
    this,
    i,
    'getListParameters',
    'getList',
    RESOURCE_KEY,
    VALID_FIELDS_SET,
  );
  if (rc) {
    (qs as any)[rcParamName] = rc;
    const aliases = ['resultColumns', 'resultcolumns', 'fields', 'select'];
    for (const key of aliases) {
      if (key !== rcParamName) delete (qs as any)[key];
    }
  }

  const headers = buildHeaders(gp);
  const endpoint = '/JmTrxList';

  // Readable debug URL
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // Execute — try to get full response (headers + status) when available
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

  const responseBody = (res as any)?.body ?? res;
  const responseHeaders = (res as any)?.headers ?? {};
  const statusCode: number | undefined =
    typeof (res as any)?.statusCode === 'number' ? (res as any).statusCode : undefined;

  const arr = Array.isArray(responseBody) ? responseBody : [responseBody];

  return arr.map((r) => ({
    json: {
      data: r as IDataObject,
      meta: {
        headers: responseHeaders,
        statusCode,
      },
      // DEBUG (enable if needed)
      // _debug_requestUrl: fullUrl,
      // _debug_resultColumnsRaw: rc ?? null,
      // _debug_rcParamName: rcParamName,
      // _debug_qs: qs,
      // _debug_meta: debugMeta,
    },
  }));
}
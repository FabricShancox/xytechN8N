// src/nodes/Xytech/operations/SchResource/getSchResourceList.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

// schema
import { schResourceFields } from '../../schemas/SchResource.fields';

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

export async function execGetSchResourceList(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const pageSize = this.getNodeParameter('listPageSize', i) as number;
  const page = this.getNodeParameter('listPage', i) as number;
  const useCustomQuery = this.getNodeParameter('useCustomQuery', i, false) as boolean;
  const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {}) as IDataObject;

  const RESOURCE_KEY = 'sch_resource';
  const VALID_FIELDS_SET = new Set(schResourceFields);

  // Base qs
  const qs: IDataObject = { pageSize, page };
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  // Query
  if (useCustomQuery) {
    const custom = this.getNodeParameter('listQueryCustom', i) as unknown;
    qs.query = normalizeCustomQuery(custom);
  } else {
    const builderRoot = (this.getNodeParameter('listQueryBuilder', i, {}) as IDataObject);
    const conds = (builderRoot?.condition as IDataObject[]) || [];
    qs.query = buildQueryFromBuilder(conds as any);
  }
  if (!qs.query) delete (qs as any).query;

  // Sort + extra params
  applySort(gp, qs);
  applyCustomParams(gp, qs);

  // Result Columns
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
  const endpoint = '/SchResourceList';
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 🔸 Ask for full response so we can read headers + status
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

  // With fullResponse=true, transport returns a normalized shape:
  // { statusCode?: number, headers: IDataObject, body: any }
  const statusCode: number | undefined = (res as any).statusCode;
  const responseHeaders: IDataObject = (res as any).headers ?? {};
  const body = (res as any).body;

  const arr = Array.isArray(body) ? body : [body];

  return arr.map((r) => ({
    json: {
      data: r,
      meta: {
        headers: responseHeaders,
        statusCode,
      },
      // DEBUG (optional)
    //   _debug_requestUrl: fullUrl,
    //   _debug_qs: qs,
    //   _debug_meta: debugMeta,
    },
  }));
}
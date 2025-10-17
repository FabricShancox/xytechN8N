import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';


// parameters
import {
  applyCustomParams,
  applySort,
  buildResultColumnsList,
  buildQueryFromBuilder,
  normalizeCustomQuery,
  mapIncludeIgnore,
} from '../../utils/parameters';

// headers
import { buildHeaders } from '../../utils/headers';

export async function execGetJobList(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const pageSize = this.getNodeParameter('listPageSize', i) as number;
  const page = this.getNodeParameter('listPage', i) as number;
  const queryMode = this.getNodeParameter('listQueryMode', i) as string;
  const gp = (this.getNodeParameter('getListParameters', i, {}) ?? {}) as IDataObject;

  const qs: IDataObject = { pageSize, page };
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling = mapIncludeIgnore(gp.nullvaluehandling);

  if (queryMode === 'custom') {
    const custom = this.getNodeParameter('listQueryCustom', i) as unknown;
    qs.query = normalizeCustomQuery(custom);
  } else {
    const builderRoot = (this.getNodeParameter('listQueryBuilder', i, {}) as IDataObject);
    const conds = (builderRoot?.condition as IDataObject[]) || [];
    const conditions = conds.map((c) => ({
      field: ((c.field as string) || '').trim(),
      operator: (c.operator as string) || '$eq',
      value: (c.value as string) || '',
      values: c.values as IDataObject,
      from: (c.from as string) || '',
      to: (c.to as string) || '',
    }));
    qs.query = buildQueryFromBuilder(conditions as any);
  }

  // Sort & resultColumns
  applySort(gp, qs);
  const rc = buildResultColumnsList.call(this, i);
  if (rc) qs.resultColumns = rc;

  // Headers & extra params
  applyCustomParams(gp, qs);
  const headers = buildHeaders(gp);

  const res = await xytechRequest.call(this, 'GET', '/JmJobList', undefined, qs, undefined, headers);
  const arr = Array.isArray(res) ? res : [res];
  return arr.map((r) => ({ json: r }));
}
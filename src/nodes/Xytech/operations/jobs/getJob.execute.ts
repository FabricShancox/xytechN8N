import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
// parameters
import {
  applyCustomParams,
  applySort,
  buildResultColumnsRecord,
  mapIncludeIgnore,
} from '../../utils/parameters';
// headers
import { buildHeaders } from '../../utils/headers';

export async function execGetJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const jobNo = this.getNodeParameter('job_no', i) as string;
  const gp = (this.getNodeParameter('getRecordParameters', i, {}) ?? {}) as IDataObject;

  const qs: IDataObject = {};
  qs.alternatekeyhandling = mapIncludeIgnore(gp.alternatekeyhandling);
  qs.nullvaluehandling    = mapIncludeIgnore(gp.nullvaluehandling);

  applySort(gp, qs);

const rc = buildResultColumnsRecord.call(this, i);  if (rc) qs.resultColumns = rc;

  applyCustomParams(gp, qs);
  const headers = buildHeaders(gp);

  const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
  const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);

  const arr = Array.isArray(res) ? res : [res];
  return arr.map((r) => ({ json: r }));
}
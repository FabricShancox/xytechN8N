import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';

export async function execDeleteJob(this: any, i: number, returnItems: Array<{ json: IDataObject }>) {
  const jobNo = this.getNodeParameter('job_no', i) as string;
  if (!jobNo || String(jobNo).trim() === '') {
    throw new Error('Job Number (job_no) is required.');
  }

  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};

  // Build headers (auth + SaveArgument + any custom headers)
  const headers = (buildHeaders(gp) || {}) as IDataObject;

  // Query params (optional)
  const qs: IDataObject = {};
  const cp = ((gp as any).customParams?.param ?? []) as Array<{ key: string; val: string }>;
  for (const p of cp) if (p?.key) qs[p.key] = p.val ?? '';

  const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
  const res = await xytechRequest.call(
    this,
    'DELETE',
    endpoint,
    undefined as unknown as IDataObject,
    qs,
    undefined,
    headers,
  );

  const statusCode = (res && typeof (res as any).statusCode === 'number') ? (res as any).statusCode : undefined;

  returnItems.push({
    json: {
      ok: true,
      job_no: jobNo,
      endpoint,
      statusCode: statusCode ?? (res ? undefined : 204),
      request: {
        method: 'DELETE',
        url: endpoint,
        headers,
        qs,
      },
      response: res ?? { status: 204, message: 'No Content' },
    },
  });
}
// src/nodes/Xytech/operations/jobs/putJob.execute.ts
import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';

export async function execPutJob(this: any, i: number, returnItems: Array<{ json: IDataObject }>) {
  const jobNo = this.getNodeParameter('job_no', i) as string;
  if (!jobNo || String(jobNo).trim() === '') {
    throw new Error('Job Number (job_no) is required.');
  }

  const core = (this.getNodeParameter('core', i, {}) as IDataObject) || {};
  const additionalFields = (this.getNodeParameter('additionalFields', i, {}) as IDataObject) || {};

  const jmJob: Record<string, any> = { job_no: /^\d+$/.test(jobNo) ? Number(jobNo) : jobNo };

  // Map core fields directly
  if (core.job_desc) jmJob.job_desc = core.job_desc;
  if (core.cust_id) jmJob.cust_id = core.cust_id;
  if (core.job_type_no) jmJob.job_type_no = core.job_type_no;
  if (core.status_code) jmJob.active = core.status_code;
  if (core.date_started) {
    const d = new Date(core.date_started as string);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    jmJob.date_started = `${yyyy}-${mm}-${dd}T00:00:00`;
  }

  // Additional fields merged in
  const addlList = (additionalFields as any)?.field as Array<{ fieldId: string; value: any }> | undefined;
  if (Array.isArray(addlList)) {
    for (const kv of addlList) {
      if (kv?.fieldId) jmJob[kv.fieldId] = kv.value;
    }
  }

  const body = { jm_job: [jmJob] };

  const headers = buildHeaders({});
  headers['Content-Type'] = 'application/json';

  const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
  const res = await xytechRequest.call(this, 'PUT', endpoint, body as unknown as IDataObject, {}, undefined, headers);

  const statusCode = (res && typeof (res as any).statusCode === 'number') ? (res as any).statusCode : undefined;

  returnItems.push({
    json: {
      ok: true,
      job_no: jobNo,
      endpoint,
      statusCode: statusCode ?? (res ? undefined : 204),
      request: { method: 'PUT', url: endpoint, headers, body },
      response: res ?? { status: 204, message: 'No Content' },
    },
  });
}
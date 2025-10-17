import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { applyCustomParams } from '../../utils/parameters';

function normalizeDateMidnight(v: unknown): string {
  // If user picked date-only, keep it and add midnight in ISO-ish form
  if (typeof v === 'string') {
    const dateOnly = v.match(/^\d{4}-\d{2}-\d{2}$/)?.[0];
    if (dateOnly) return `${dateOnly}T00:00:00`;
  }
  const d = new Date(v as any);
  if (!isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T00:00:00`;
  }
  return String(v ?? '');
}

export async function execPatchJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const jobNo = this.getNodeParameter('job_no', i) as string;

  // Read optional core fields
  const core = (this.getNodeParameter('core', i, {}) ?? {}) as IDataObject;

  // Build new body shape: { jm_job: [ { job_no, ...fields } ] }
  const job_desc = (core.job_desc as string) || '';
  const cust_id = (core.cust_id as string) || '';
  const job_type_no = core.job_type_no as number | undefined;
  const status_code = (core.status_code as string) || '';
  const date_started = core.date_started as string | undefined;

  // Base jm_job with mandatory job_no
  const jmJob: Record<string, any> = {
    job_no: /^\d+$/.test(jobNo) ? Number(jobNo) : jobNo,
  };

  // Map supported core fields directly
  if (job_desc) jmJob.job_desc = job_desc;
  if (cust_id) jmJob.cust_id = cust_id;
  if (typeof job_type_no === 'number' && !Number.isNaN(job_type_no)) {
    jmJob.job_type_no = job_type_no;
  }
  // Status code should be sent under the field name `active`
  if (status_code) {
    jmJob.active = status_code;
  }
  if (date_started) {
    jmJob.date_started = normalizeDateMidnight(date_started);
  }

  // Additional key/value pairs -> merge into jm_job[0]
  const extraPairs = this.getNodeParameter('additionalFields.field', i, []) as IDataObject[];
  for (const kv of extraPairs) {
    const key = ((kv.fieldId as string) || '').trim();
    if (!key) continue;
    (jmJob as any)[key] = kv.value as string;
  }

  const body: IDataObject = { jm_job: [jmJob] };

  // Query params (optional)
  const qs: IDataObject = {};
  const gp = (this.getNodeParameter('patchParameters', i, {}) ?? {}) as IDataObject;
  applyCustomParams(gp, qs);

  // Headers: merge user headers
  const headers = (buildHeaders(gp) || {}) as IDataObject;
  (headers as any)['Content-Type'] = 'application/json-patch+json';

  const endpoint = `/JmJob/Job_no=${encodeURIComponent(jobNo)}`;
  const res = await xytechRequest.call(this, 'PATCH', endpoint, body as unknown as IDataObject, qs, undefined, headers);

  // Always emit a helpful summary that includes exactly what we sent and what we received
  const statusCode = (res && typeof (res as any).statusCode === 'number') ? (res as any).statusCode : undefined;
  return [
    {
      json: {
        ok: true,
        job_no: jobNo,
        endpoint,
        statusCode: statusCode ?? (res ? undefined : 204),
        request: {
          method: 'PATCH',
          url: endpoint,
          headers,
          body,
          qs,
        },
        response: res ?? { status: 204, message: 'No Content' },
      },
    },
  ];
}
// src/nodes/Xytech/operations/JmJob/patchJob.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
// headers
import { buildHeaders } from '../../utils/headers';
// parameters
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction'; // NEW IMPORT

export async function execPatchJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // Required identifier
  const jobNo = this.getNodeParameter('job_no', i) as number;

  // Optional custom fields check (needed for displayOptions logic)
  const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;

  // Optional headers/SaveArgument
  const gp = (this.getNodeParameter('patchParameters', i, {}) as IDataObject) || {};

  // 1. Extract schema-driven fields (key is 'field')
  const schemaFields = extractFieldsToMap.call(this, i, 'fieldsToUpdate', 'field');

  // 2. Extract custom fields (key is 'name')
  let customFields: IDataObject = {};
  if (useCustom) {
    customFields = extractFieldsToMap.call(this, i, 'customFields', 'name');
  }

  // Build the "POST-like" payload for PATCH
  // { "jm_job": [ { "job_no": { "job_no": <num> }, <field1>: <val1>, ... } ] }
  const record: IDataObject = {
    job_no: { job_no: jobNo },
    ...schemaFields,
    ...customFields,
  };

  const payload: IDataObject = { jm_job: [record] };

  // Build headers and enforce JSON Patch content type
  const headers = buildHeaders(gp) as Record<string, string>;
  headers['Accept'] = headers['Accept'] || 'application/json';
  headers['Content-Type'] = 'application/json-patch+json';

  const resp = await xytechRequest.call(
    this,
    'PATCH',
    `/JmJob/job_no=${jobNo}`,
    payload,
    undefined,
    undefined,
    headers,
    { fullResponse: true },
  );

  const body = (resp as any)?.body;
  const hdrs = (resp as any)?.headers ?? {};
  const statusCode = (resp as any)?.statusCode;

  const arr = Array.isArray(body) ? body : [body];
  return arr.map((r) => ({
    json: {
      ok: true,
      data: r,
      meta: {
        job_no: jobNo,
        method: 'PATCH',
        headers: hdrs,
        statusCode,
      },
    },
  }));
}
// src/nodes/Xytech/operations/JmJob/createJob.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { toStringSafe } from '../../utils/parameters/safe'; // ✅ safer string handling

export async function execCreateJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // ✅ Core fields (still typed)
  const job_desc = toStringSafe(this.getNodeParameter('job_desc', i));
  const cust_id = toStringSafe(this.getNodeParameter('cust_id', i));
  const job_type_no = Number(this.getNodeParameter('job_type_no', i));
  const status_code = toStringSafe(this.getNodeParameter('status_code', i));

  // ✅ Safe parse additional fields
  const extraPairs = this.getNodeParameter('additionalFields.field', i, []) as IDataObject[];
  const extras: IDataObject = {};
  for (const kv of extraPairs) {
    const key = toStringSafe((kv as any)?.fieldId);
    if (key) extras[key] = (kv as any)?.value;
  }

  // ✅ Safe parse custom fields
  const customPairs = (this.getNodeParameter('customFields.field', i, []) as IDataObject[]) || [];
  for (const cf of customPairs) {
    const key = toStringSafe((cf as any)?.fieldId);
    if (key) extras[key] = (cf as any)?.value;
  }

  // ✅ Request body
  const body: IDataObject = {
    jm_job: [
      {
        job_desc,
        cust_id,
        job_type_no,
        Active: { status_code },
        ...extras,
      },
    ],
  };

  // ✅ Call Xytech transport
  const created = await xytechRequest.call(this, 'POST', '/JmJob', body);

  // ✅ Structured debug info for n8n output
  return [
    {
      json: {
        ...(created as IDataObject),
        _debug: {
          endpoint: '/JmJob',
          payload: body,
        },
      },
    },
  ];
}
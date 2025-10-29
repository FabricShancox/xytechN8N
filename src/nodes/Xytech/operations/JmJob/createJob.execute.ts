import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';

export async function execCreateJob(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  const job_desc = this.getNodeParameter('job_desc', i) as string;
  const cust_id = this.getNodeParameter('cust_id', i) as string;
  const job_type_no = this.getNodeParameter('job_type_no', i) as number;
  const status_code = this.getNodeParameter('status_code', i) as string;

  const extraPairs = this.getNodeParameter('additionalFields.field', i, []) as IDataObject[];
  const extras: IDataObject = {};
  for (const kv of extraPairs) {
    const key = ((kv.fieldId as string) || '').trim();
    if (key) extras[key] = kv.value as string;
  }

  const customPairs = (this.getNodeParameter('customFields.field', i, []) as IDataObject[]) || [];
  for (const cf of customPairs) {
    const key = ((cf.fieldId as string) || '').trim();
    if (key) extras[key] = cf.value as string;
  }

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

  const created = await xytechRequest.call(this, 'POST', '/JmJob', body);
  return [{ json: created as IDataObject }];
}
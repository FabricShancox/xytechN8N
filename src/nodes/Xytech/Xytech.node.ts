import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import { properties } from './descriptions';
import { execGetJob } from './operations/jobs/getJob.execute';
import { execGetJobList } from './operations/jobs/getJobList.execute';
import { execCreateJob } from './operations/jobs/createJob.execute';
import { execPatchJob } from './operations/jobs/patchJob.execute';
import { execDeleteJob } from './operations/jobs/deleteJob.execute';
import { execPutJob } from './operations/jobs/putJob.execute';

export class Xytech implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Xytech',
    name: 'xytech',
    icon: 'file:xytech.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
    description: 'Xytech integration',
    defaults: { name: 'Xytech' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'xytechApi', required: true }],
    properties,
  };

  async execute(this: IExecuteFunctions) {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      const resource = this.getNodeParameter('resource', i) as string;
      const operation = this.getNodeParameter('operation', i) as string;

      if (resource === 'jobs' && operation === 'patchJob') {
        const result = await execPatchJob.call(this, i);
        out.push(...result);
        continue;
      }
      if (resource === 'jobs' && operation === 'getJob') {
        out.push(...(await execGetJob.call(this, i)));
        continue;
      }
      if (resource === 'jobs' && operation === 'getJobList') {
        out.push(...(await execGetJobList.call(this, i)));
        continue;
      }
      if (resource === 'jobs' && operation === 'createJob') {
        out.push(...(await execCreateJob.call(this, i)));
        continue;
      }
      if (resource === 'jobs' && operation === 'deleteJob') {
        await execDeleteJob.call(this, i, out);
        continue;
      }
      if (resource === 'jobs' && operation === 'putJob') {
        await execPutJob.call(this, i, out);
        continue;
      }

      out.push({ json: { ok: false, error: `Not implemented: ${resource}/${operation}` } });
    }

    return [out];
  }
}
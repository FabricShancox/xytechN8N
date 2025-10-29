import type { INodeProperties } from 'n8n-workflow';

export const jobsDeleteJobDescription: INodeProperties[] = [
  {
    displayName: 'Job Number',
    name: 'job_no',
    type: 'string',
    required: true,
    default: '',
    description: 'The job_no of the job to delete',
    displayOptions: { show: { resource: ['jobs'], operation: ['deleteJob'] } },
  }
];
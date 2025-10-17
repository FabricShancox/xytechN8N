import type { INodeProperties } from 'n8n-workflow';
import { jobsGetJobDescription } from './operations/jobs/getJob.description';
import { jobsGetJobListDescription } from './operations/jobs/getJobList.description';
import { jobsCreateJobDescription } from './operations/jobs/createJob.description';
import { jobsPatchJobDescription } from './operations/jobs/patchJob.description';
import { jobsDeleteJobDescription } from './operations/jobs/deleteJob.description';
// import { jobsPutJobDescription } from './operations/jobs/putJob.description';


export const properties: INodeProperties[] = [
  // Resource
  {
    displayName: 'Resource',
    name: 'resource',
    type: 'options',
    options: [{ name: 'Jobs', value: 'jobs' }],
    default: 'jobs',
  },

  // Operation
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    options: [
      { name: 'Get Job', value: 'getJob' },
      { name: 'Get Job List', value: 'getJobList' },
      { name: 'Create Job', value: 'createJob' },
      { name: 'Patch Job', value: 'patchJob' },
      { name: 'Delete Job', value: 'deleteJob' },
    //  { name: 'Put Job', value: 'putJob' },


    ],
    default: 'getJob',
    displayOptions: { show: { resource: ['jobs'] } },
  },

  // Spread in operation-specific parameters
  ...jobsGetJobDescription,
  ...jobsGetJobListDescription,
  ...jobsCreateJobDescription,
  ...jobsPatchJobDescription,
  ...jobsDeleteJobDescription,
  // ...jobsPutJobDescription
];
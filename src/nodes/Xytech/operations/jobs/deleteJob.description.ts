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
  },
  {
    displayName: 'Parameters',
    name: 'deleteParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['deleteJob'] } },
    options: [
      { displayName: 'SaveArgument (Header, JSON)', name: 'saveArgument', type: 'json', default: '{}' },
      {
        displayName: 'Custom Query Params',
        name: 'customParams',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
          {
            name: 'param',
            displayName: 'Param',
            values: [
              { displayName: 'Name', name: 'key', type: 'string', default: '' },
              { displayName: 'Value', name: 'val', type: 'string', default: '' },
            ],
          },
        ],
      },
      {
        displayName: 'Custom Headers',
        name: 'customHeaders',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
          {
            name: 'header',
            displayName: 'Header',
            values: [
              { displayName: 'Name', name: 'key', type: 'string', default: '' },
              { displayName: 'Value', name: 'val', type: 'string', default: '' },
            ],
          },
        ],
      },
    ],
  },
];
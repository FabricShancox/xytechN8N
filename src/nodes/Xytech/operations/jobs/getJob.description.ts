import type { INodeProperties } from 'n8n-workflow';
import {
  resultColumnsModeField,
  resultColumnsBuilderFields,
  resultColumnsCustomField,
} from '../../utils/parameters/ui/resultColumns.description';

export const jobsGetJobDescription: INodeProperties[] = [
  {
    displayName: 'Job Number',
    name: 'job_no',
    type: 'string',
    required: true,
    default: '',
    description: 'The job_no key for the job to retrieve',
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
  },

  // 👇 Top-level resultColumns UI (safe displayOptions)
  { ...resultColumnsModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } } },
  { ...resultColumnsBuilderFields, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], resultColumnsMode: ['builder'] } } },
  { ...resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], resultColumnsMode: ['custom'] } } },

  // Collapsed optional parameters — keep only items without cross-dependency
  {
    displayName: 'Parameters',
    name: 'getRecordParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    options: [
      {
        displayName: 'Alternate Key Handling',
        name: 'alternatekeyhandling',
        type: 'boolean',
        default: false,
      },
      {
        displayName: 'Null Value Handling',
        name: 'nullvaluehandling',
        type: 'boolean',
        default: false,
      },
      {
        displayName: 'SaveArgument (Header, JSON)',
        name: 'saveArgument',
        type: 'json',
        default: '{}',
      },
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
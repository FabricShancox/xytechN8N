import type { INodeProperties } from 'n8n-workflow';
import {
  queryModeField,
  queryCustomField,
  queryBuilderCollection,
} from '../../utils/parameters/ui/query.description';
import {
  resultColumnsModeField,
  resultColumnsBuilderFields,
  resultColumnsCustomField,
} from '../../utils/parameters/ui/resultColumns.description';

export const jobsGetJobListDescription: INodeProperties[] = [
  // Query UI (top-level)
  { ...queryModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } } },
  { ...queryCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], listQueryMode: ['custom'] } } },
  { ...queryBuilderCollection, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], listQueryMode: ['builder'] } } },

  // Pagination (top-level)
  {
    displayName: 'Page Size',
    name: 'listPageSize',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 25,
    required: true,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },
  {
    displayName: 'Page',
    name: 'listPage',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 1,
    required: true,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },

  // Result Columns (top-level)
  { ...resultColumnsModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } } },
  { ...resultColumnsBuilderFields, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], resultColumnsMode: ['builder'] } } },
  { ...resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], resultColumnsMode: ['custom'] } } },

  // Optional parameters (collection) — keep only items without cross-dependencies
  {
    displayName: 'Parameters',
    name: 'getListParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    options: [
      { displayName: 'Alternate Key Handling', name: 'alternatekeyhandling', type: 'boolean', default: false },
      { displayName: 'Null Value Handling', name: 'nullvaluehandling', type: 'boolean', default: false },

      // Sorting
      {
        displayName: 'Sort',
        name: 'sort',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
          {
            name: 'by',
            displayName: 'Field',
            values: [
              { displayName: 'Expression', name: 'expr', type: 'string', default: '', placeholder: 'job_desc desc' },
            ],
          },
        ],
      },

      // Headers & extra params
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
// src/nodes/Xytech/operations/TcEmployee/getTcEmployee.description.ts
import type { INodeProperties } from 'n8n-workflow';

// TcEmployee schema-backed field options (for the Builder list)
// ⬇️ Use the *function* export, not the materialized array
import { tcEmployeeFieldOptions } from '../../schemas/TcEmployee.fields';

// Reusable UI fragments
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';
import {
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
} from '../../utils/parameters/ui/params.parameters';
import {
  customQueryParamsParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';
import { createResultColumnsStandardFields } from '../../utils/parameters/ui/params.fields';
import { useCustomResultColumnsToggle } from '../../utils/parameters/ui/params.ui';

// Instantiate reusable “standard fields” builder using the TcEmployee schema
// (expects a FieldOptionsFn: () => { name: string; value: string }[])
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(tcEmployeeFieldOptions);

export const tcEmployeeGetDescription: INodeProperties[] = [
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    required: true,
    default: '',
    description: 'The list_id key for the Employee to retrieve (max 10 characters).',
    placeholder: '',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
  },

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
  },

  // Builder: pick fields from TcEmployee schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the TcEmployee schema to include under "tc_employee".',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['getTcEmployee'],
        useCustomResultColumns: [false],
      },
    },
  },

  // Custom JSON resultColumns
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['getTcEmployee'],
        useCustomResultColumns: [true],
      },
    },
  },

  // Collapsed optional parameters
  {
    displayName: 'Parameters',
    name: 'getRecordParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
    options: [
      // Fetch toggles
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,

      // Request-level options
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
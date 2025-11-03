// src/nodes/Xytech/operations/SysAddress/getSysAddress.description.ts
import type { INodeProperties } from 'n8n-workflow';

// SysAddress schema-backed field options (for the Builder list)
// ⬇️ Use the *function* export, not the materialized array
import { sysAddressFieldOptionsFn } from '../../schemas/SysAddress.fields';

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

// Instantiate reusable “standard fields” builder using the SysAddress schema
// (expects a FieldOptionsFn: () => { name: string; value: string }[])
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(sysAddressFieldOptionsFn);

export const sysAddressGetDescription: INodeProperties[] = [
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    required: true,
    default: '',
    description: 'The list_id key for the Contact to retrieve (max 10 characters).',
    placeholder: '',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysAddress'] } },
  },

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysAddress'] } },
  },

  // Builder: pick fields from SysAddress schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the SysAddress schema to include under "sys_address".',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['getSysAddress'],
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
        operation: ['getSysAddress'],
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
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysAddress'] } },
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
// src/nodes/Xytech/operations/ApVendor/getApVendor.description.ts
import type { INodeProperties } from 'n8n-workflow';

// ApVendor schema-backed field options (for the Builder list)
// ⬇️ Use the *function* export, not the materialized array
import { apVendorFieldOptionsFn } from '../../schemas/ApVendor.fields';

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

// Instantiate reusable “standard fields” builder using the ApVendor schema
// (expects a FieldOptionsFn: () => { name: string; value: string }[])
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(apVendorFieldOptionsFn);

export const apVendorGetDescription: INodeProperties[] = [
  {
    displayName: 'Vendor ID',
    name: 'vend_id',
    type: 'string',
    required: true,
    default: '',
    description: 'The vend_id key for the Vendor to retrieve (max 10 characters).',
    placeholder: '',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getApVendor'] } },
  },

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getApVendor'] } },
  },

  // Builder: pick fields from ApVendor schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the ApVendor schema to include under "tc_employee".',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['getApVendor'],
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
        operation: ['getApVendor'],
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
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getApVendor'] } },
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
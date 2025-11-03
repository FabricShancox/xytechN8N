// src/nodes/Xytech/operations/SysUser/getSysUser.description.ts
import type { INodeProperties } from 'n8n-workflow';

// SysUser schema-backed field options (for the Builder list)
import { sysUserFieldOptions } from '../../schemas/SysUser.fields';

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

// Instantiate reusable “standard fields” builder using the SysUser schema
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(sysUserFieldOptions);

export const sysUserGetDescription: INodeProperties[] = [
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    required: true,
    default: '',
    description: 'The list_id key for the User to retrieve (max 10 characters).',
    placeholder: '',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
  },

  // 👇 Top-level resultColumns UI (same pattern as Work Order)

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
  },

  // Builder: pick fields from SysUser schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the SysUser schema to include under "sys_user".',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['getSysUser'],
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
        operation: ['getSysUser'],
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
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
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
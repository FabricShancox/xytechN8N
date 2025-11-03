// src/nodes/Xytech/operations/SchGroup/getSchGroup.description.ts
import type { INodeProperties } from 'n8n-workflow';

// SchGroup schema-backed field options (for the Builder list)
import { schGroupFieldOptions } from '../../schemas/SchGroup.fields';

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

// Instantiate reusable “standard fields” builder using the SchGroup schema
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(schGroupFieldOptions);

export const schGroupGetDescription: INodeProperties[] = [
  {
    displayName: 'Group Code',
    name: 'group_code',
    type: 'string',
    required: true,
    default: '',
    description: 'The Group_code key for the Scheduling Group to retrieve (max 10 characters).',
    placeholder: 'e.g. VIDEO01',
    displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
  },

  // 👇 Top-level resultColumns UI (same pattern as Work Order)

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
  },

  // Builder: pick fields from SchGroup schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the SchGroup schema to include under "sch_group".',
    displayOptions: {
      show: {
        resource: ['schGroup'],
        operation: ['getSchGroup'],
        useCustomResultColumns: [false],
      },
    },
  },

  // Custom JSON resultColumns
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: ['schGroup'],
        operation: ['getSchGroup'],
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
    displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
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
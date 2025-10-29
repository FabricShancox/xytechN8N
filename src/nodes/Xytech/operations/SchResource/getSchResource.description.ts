// src/nodes/Xytech/operations/SchResource/getSchResource.description.ts
import type { INodeProperties } from 'n8n-workflow';

// SchResource schema-backed field options (for the Builder list)
import { schResourceFieldOptions } from '../../schemas/SchResource.fields';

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

// Instantiate reusable “standard fields” builder using the SchResource schema
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(schResourceFieldOptions);

export const schResourceGetDescription: INodeProperties[] = [
  {
    displayName: 'Resource Code',
    name: 'resource_code',
    type: 'string',
    required: true,
    default: '',
    description: 'The resource_code key for the Scheduling Resource to retrieve (max 10 characters).',
    placeholder: 'e.g. VIDEO01',
    displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
  },

  // 👇 Top-level resultColumns UI (same pattern as Work Order)

  // Use Custom Result Columns toggle
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
  },

  // Builder: pick fields from SchResource schema
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the SchResource schema to include under "sch_resource".',
    displayOptions: {
      show: {
        resource: ['schResource'],
        operation: ['getSchResource'],
        useCustomResultColumns: [false],
      },
    },
  },

  // Custom JSON resultColumns
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: ['schResource'],
        operation: ['getSchResource'],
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
    displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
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
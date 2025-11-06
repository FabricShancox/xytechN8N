// src/nodes/Xytech/operations/SchRosterTimeOff/createSchRosterTimeOff.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for SchRosterTimeOff
import { schRosterTimeOffFieldOptions } from '../../schemas/SchRosterTimeOff.fields';

// Reuse shared UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// Optional: request-level headers (if needed)
import { customHeadersParameter } from '../../utils/parameters/ui/params.headers';

/** Helper to clone/retitle the fixedCollection for nested record use */
function cloneForRecord(
  param: INodeProperties,
  name: string,
  displayName: string,
): INodeProperties {
  const p = { ...param } as INodeProperties;
  const optionsArray = p.options as INodePropertyCollection[] | undefined;

  p.name = name;
  p.displayName = displayName;
  p.placeholder = 'Add Field…';

  if (optionsArray && optionsArray.length > 0) {
    const first = { ...optionsArray[0] } as INodePropertyCollection;
    first.displayName = 'Add Field…';
    (p.options as INodePropertyCollection[])[0] = first;
  }
  return p;
}

// Create reusable “Additional Fields” parameter for each roster
const baseAdditionalFields = createFieldsToUpdateParameter(schRosterTimeOffFieldOptions);
const recordAdditionalFields = cloneForRecord(
  baseAdditionalFields,
  'recordAdditionalFields',
  'Additional Fields',
);

export const schRosterTimeOffCreateDescription: INodeProperties[] = [
  // --- Multi-record Rosters ---
  {
    displayName: 'Rosters',
    name: 'rosters',
    type: 'fixedCollection',
    description: 'Add one or more roster entries',
    typeOptions: {
      multipleValues: true,
      sortable: true,
      multipleValueButtonText: 'Add Roster',
      itemLabel: '={{$value.resource_code || "Roster"}}',
    },
    default: {},
    options: [

      {
        name: 'roster',
        displayName: 'Roster',
        values: [
          // ✅ Required
		     {
            displayName: 'Off Type ID',
            name: 'time_off_type_no',
            type: 'string',
            required: true,
            default: '',
            placeholder: '',
            description:
              'Required',
          },
          {
            displayName: 'Resource Code',
            name: 'resource_code',
            type: 'string',
            required: true,
            default: '',
            placeholder: '',
            description:
              'Required',
          },
          // 🟡 Optional
          {
            displayName: 'Group Code',
            name: 'group_code',
            type: 'string',
            default: '',
            placeholder: 'Optional group code)',
            description: 'Optional. Included only if provided.',
          },
          // ✅ Required
          {
            displayName: 'Start Time',
            name: 'trx_begin_dt',
            type: 'dateTime',
            required: true,
            default: '',
            description: 'Required',
          },
          // ✅ Required
          {
            displayName: 'End Time',
            name: 'trx_end_dt',
            type: 'dateTime',
            required: true,
            default: '',
            description: 'Required',
          },

          // Schema-backed extras (optional)
          { ...recordAdditionalFields },

          // Custom fields (optional)
          {
            ...addCustomFieldsToggle,
            name: 'recordAddCustomFields',
            displayName: 'Add Custom Fields',
            description: 'Add fields not present in the SchRosterTimeOff schema.',
          },
          {
            ...createCustomFieldsCollection,
            name: 'recordCustomFields',
            displayName: 'Custom Fields',
            displayOptions: { show: { recordAddCustomFields: [true] } },
          },
        ],
      },
    ],
    displayOptions: {
      show: { resource: ['schRosterTimeOff'], operation: ['createSchRosterTimeOff'] },
    },
  },

  // --- Optional request-level headers ---
  {
    ...customHeadersParameter,
    displayOptions: {
      show: { resource: ['schRosterTimeOff'], operation: ['createSchRosterTimeOff'] },
    },
  },
];
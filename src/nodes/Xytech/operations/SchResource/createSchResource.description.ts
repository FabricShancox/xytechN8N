// src/nodes/Xytech/operations/SchResource/createSchResource.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// ✅ Use the SchResource schema options you generated
import { schResourceFieldOptions } from '../../schemas/SchResource.fields';

// Reuse shared UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// Custom Headers (shown next to Save Argument)
import { customHeadersParameter } from '../../utils/parameters/ui/params.headers';

/** Helper to clone & retitle the fixedCollection for "create" context */
function cloneAndModifyFixedCollection(param: INodeProperties): INodeProperties {
  const p = { ...param } as INodeProperties;
  const optionsArray = p.options as INodePropertyCollection[] | undefined;

  p.displayName = 'Additional Fields';
  p.name = 'additionalFields';
  p.placeholder = 'Add New Field…';

  if (optionsArray && optionsArray.length > 0) {
    const first = { ...optionsArray[0] } as INodePropertyCollection;
    first.displayName = 'Add New Field…';
    (p.options as INodePropertyCollection[])[0] = first;
  }
  return p;
}

// 1) Build the reusable Additional Fields param from the SchResource schema
const additionalFieldsParameter = createFieldsToUpdateParameter(schResourceFieldOptions);

// 2) Retitle for the create form
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);

export const schResourceCreateDescription: INodeProperties[] = [
  // --- Core SchResource fields (keep minimal; others via Additional Fields) ---
  {
    displayName: 'Resource Code',
    name: 'resource_code',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. VIDEO01',
    description: 'Unique code for the scheduling resource (max 10 characters).',
    typeOptions: { // UI-only hint; enforce in execute file
      // n8n has no hard char limit for strings; enforce in execute
    },
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },
  {
    displayName: 'Resource Description',
    name: 'resource_desc',
    type: 'string',
    required: true,
    default: '',
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },

  // --- Save Argument: Group Code (appears after toggle, grouped with Custom Headers) ---
  {
    displayName: 'Group Code',
    name: 'group_code',
    type: 'string',
    default: '',
    placeholder: '',
    description:
      'Sets SaveArgument header {"GroupCode":"<code>"} to assign a default group for this resource.',
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },

    // --- Schema-backed Additional Fields (SchResource) ---
  {
    ...modifiedAdditionalFieldsParameter,
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },
  // --- Custom Fields toggle (free-form) ---
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the SchResource schema',
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },
  // --- Custom Headers (paired with Save Argument) ---
  {
    ...customHeadersParameter,
    displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
  },

  // --- Custom Fields collection (shown only if toggle enabled) ---
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['schResource'],
        operation: ['createSchResource'],
        addCustomFields: [true],
      },
    },
  },
];
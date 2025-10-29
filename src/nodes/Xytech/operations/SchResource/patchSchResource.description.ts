import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for SchResource
import { schResourceFieldOptions } from '../../schemas/SchResource.fields';

// Reuse shared UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// 🧩 SaveArgument + Custom Headers
import {
  saveArgumentParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';

/** Helper to clone & retitle the fixedCollection for "patch" context */
function cloneAndModifyFixedCollection(param: INodeProperties): INodeProperties {
  const p = { ...param } as INodeProperties;
  const optionsArray = p.options as INodePropertyCollection[] | undefined;

  p.displayName = 'Fields to Update';
  p.name = 'additionalFields';
  p.placeholder = 'Add Field…';

  if (optionsArray && optionsArray.length > 0) {
    const first = { ...optionsArray[0] } as INodePropertyCollection;
    first.displayName = 'Add Field…';
    (p.options as INodePropertyCollection[])[0] = first;
  }
  return p;
}

// 1️⃣ Schema-backed “Fields to Update”
const baseAdditionalFields = createFieldsToUpdateParameter(schResourceFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);

export const schResourcePatchDescription: INodeProperties[] = [
  // --- Identifier ---
  {
    displayName: 'Resource Code',
    name: 'resource_code',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. VIDEO01',
    description: 'Unique code for the scheduling resource (max 10 characters).',
    displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
  },

  // --- Schema-backed fields to update ---
  {
    ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
  },

  // --- Toggle for custom (free-form) fields ---
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the SchResource schema',
    displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
  },

  // --- Custom fields collection (only if toggle on) ---
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['schResource'],
        operation: ['patchSchResource'],
        addCustomFields: [true],
      },
    },
  },

  // --- Save Argument (generic actions like Actualize, Post, etc) ---
  {
    ...saveArgumentParameter,
    displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
  },

  // --- Custom Headers (paired near Save Argument) ---
  {
    ...customHeadersParameter,
    displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
  },
];
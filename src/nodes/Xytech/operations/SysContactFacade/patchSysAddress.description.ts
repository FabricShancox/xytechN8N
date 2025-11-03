// src/nodes/Xytech/operations/SysContactFacade/patchSysAddress.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for SysAddress (ARRAY form)
import { sysAddressFieldOptions } from '../../schemas/SysAddress.fields';

// Reuse shared UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// SaveArgument + Custom Headers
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

// ✅ Wrap the array as a FieldOptionsFn to satisfy the type
const baseAdditionalFields = createFieldsToUpdateParameter(() => sysAddressFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);

export const sysAddressPatchDescription: INodeProperties[] = [
  // --- Identifier ---
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    required: true,
    default: '',
    placeholder: '',
    description: 'Unique list_id for the address.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
  },

  // --- Schema-backed fields to update ---
  {
    ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
  },

  // --- Toggle for custom (free-form) fields ---
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the SysAddress schema',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
  },

  // --- Custom fields collection (only if toggle on) ---
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['patchSysAddress'],
        addCustomFields: [true],
      },
    },
  },

  // --- Save Argument (generic actions like Actualize, Post, etc) ---
  {
    ...saveArgumentParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
  },

  // --- Custom Headers (paired near Save Argument) ---
  {
    ...customHeadersParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
  },
];
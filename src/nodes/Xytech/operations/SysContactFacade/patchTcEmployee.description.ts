// src/nodes/Xytech/operations/SysContactFacade/patchTcEmployee.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for TcEmployee (FUNCTION form)
import { tcEmployeeFieldOptions } from '../../schemas/TcEmployee.fields';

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

// ✅ Pass the FieldOptionsFn directly (no wrapping/calling)
const baseAdditionalFields = createFieldsToUpdateParameter(tcEmployeeFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);

export const tcEmployeePatchDescription: INodeProperties[] = [
  // --- Identifier ---
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    required: true,
    default: '',
    placeholder: '',
    description: 'Unique list id',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
  },

  // --- Schema-backed fields to update ---
  {
    ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
  },

  // --- Toggle for custom (free-form) fields ---
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the TcEmployee schema',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
  },

  // --- Custom fields collection (only if toggle on) ---
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['patchTcEmployee'],
        addCustomFields: [true],
      },
    },
  },
  // --- Custom Headers (paired near Save Argument) ---
  {
    ...customHeadersParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
  },
];
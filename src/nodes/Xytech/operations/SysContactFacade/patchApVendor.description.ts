// src/nodes/Xytech/operations/SysContactFacade/patchApVendor.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// ✅ Use the FieldOptionsFn (function), not the array
import { apVendorFieldOptionsFn } from '../../schemas/ApVendor.fields';

import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';
import {
  saveArgumentParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';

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

// ✅ Pass a FieldOptionsFn
const baseAdditionalFields = createFieldsToUpdateParameter(apVendorFieldOptionsFn);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);

export const apVendorPatchDescription: INodeProperties[] = [
  {
    displayName: 'Vendor ID',
    name: 'vend_id',
    type: 'string',
    required: true,
    default: '',
    placeholder: '',
    description: 'Unique vendor id for the vendor.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
  },

  { ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
  },

  { ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the ApVendor schema',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
  },

  { ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['patchApVendor'],
        addCustomFields: [true],
      },
    },
  },

  { ...customHeadersParameter,
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
  },
];
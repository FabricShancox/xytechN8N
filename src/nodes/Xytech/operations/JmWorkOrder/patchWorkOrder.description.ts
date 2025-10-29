import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';
import { jmWorkOrderFieldOptions } from '../../schemas/JmWorkOrder.fields';
// ⬅️ Import from modular files
import {
  saveArgumentParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';
import {
  createFieldsToUpdateParameter,
} from '../../utils/parameters/ui/params.fields';
import {
  addCustomFieldsToggle,
  patchCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';


// 1. Instantiate the reusable schema-backed fields parameter
const fieldsToUpdateParameter = createFieldsToUpdateParameter(jmWorkOrderFieldOptions);

// NOTE: patchWorkOrder uses 'useCustomFields' as the toggle name, 
// and custom fields use 'name' for the key, so we align with the patch utilities.

export const workOrderPatchDescription: INodeProperties[] = [
  // Identify the record to patch
  {
    displayName: 'Work Order No Seq',
    name: 'wo_no_seq',
    type: 'string',
    required: true,
    default: '',
    description: 'The wo_no_seq of the Work Order to patch',
    displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
  },

  // Fields to update (Imported)
  {
    ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
  },

  // Toggle to allow arbitrary custom fields (Imported)
  {
    ...addCustomFieldsToggle,
    name: 'useCustomFields', // Retain 'useCustomFields' name for consistency with Job Patch
    description: 'Enable to add fields that are not present in the JmWorkOrder schema',
    displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
  },

  // Custom Fields Collection (Imported)
  {
    ...patchCustomFieldsCollection,
    displayOptions: {
      show: { resource: ['workOrder'], operation: ['patchWorkOrder'], useCustomFields: [true] },
    },
  },

  // Optional parameters / headers (using imported fragments)
  {
    displayName: 'Parameters',
    name: 'patchParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
    options: [
      // Imported common options
      customHeadersParameter,
      saveArgumentParameter,
    ],
  },
];
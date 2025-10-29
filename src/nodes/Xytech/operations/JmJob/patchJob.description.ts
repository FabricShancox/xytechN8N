import type { INodeProperties } from 'n8n-workflow';
import { jmJobFieldOptions } from '../../schemas/JmJob.fields';
import {
  saveArgumentParameter,
  customHeadersParameter,
  addCustomFieldsToggle,
  patchCustomFieldsCollection,
  createFieldsToUpdateParameter, // New Import
} from '../../utils/parameters/ui/commonParameters';

// Instantiate reusable fields using the schema options
const fieldsToUpdateParameter = createFieldsToUpdateParameter(jmJobFieldOptions);

export const jobsPatchJobDescription: INodeProperties[] = [
  // Identify the record to patch
  {
    displayName: 'Job Number',
    name: 'job_no',
    type: 'number',
    required: true,
    default: 0,
    description: 'The job_no of the job to patch',
    displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
  },

  // Fields to update (Imported and configured)
  {
    ...fieldsToUpdateParameter,
    displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
  },

  // Toggle to allow arbitrary custom fields (Imported)
  {
    ...addCustomFieldsToggle,
    name: 'useCustomFields', // Retain original name 'useCustomFields' for logic
    displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
  },

  // Custom Fields Collection (Imported)
  {
    ...patchCustomFieldsCollection,
    displayOptions: {
      show: { resource: ['jobs'], operation: ['patchJob'], useCustomFields: [true] },
    },
  },

  // Optional parameters / headers (using imported fragments)
  {
    displayName: 'Parameters',
    name: 'patchParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
    options: [
      // Imported common options
      customHeadersParameter,
      saveArgumentParameter,
    ],
  },
];
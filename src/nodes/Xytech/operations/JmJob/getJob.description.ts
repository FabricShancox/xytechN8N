import type { INodeProperties } from 'n8n-workflow';
import {
  resultColumnsCustomField,
} from '../../utils/parameters/ui/resultColumns.description';
import { jmJobFieldOptions } from '../../schemas/JmJob.fields';
import {
  saveArgumentParameter,
  customQueryParamsParameter,
  customHeadersParameter,
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
  useCustomResultColumnsToggle,       // New Import for the toggle
  createResultColumnsStandardFields,  // New Import for the field structure
} from '../../utils/parameters/ui/commonParameters';

// Instantiate reusable fields using the schema options
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(jmJobFieldOptions);

export const jobsGetJobDescription: INodeProperties[] = [
  {
    displayName: 'Job Number',
    name: 'job_no',
    type: 'string',
    required: true,
    default: '',
    description: 'The job_no key for the job to retrieve',
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
  },

  // 👇 Top-level resultColumns UI
  
  // Use Custom Result Columns Toggle (Imported)
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
  },
  
  // Result Columns Standard Fields (Imported and configured)
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the JmJob schema to include under "jm_job".', // Overriding description for context
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], useCustomResultColumns: [false] } },
  },
  
  // Result Columns Custom Field (Existing utility file import)
  { ...resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], useCustomResultColumns: [true] } } },

  // Collapsed optional parameters — using imported fragments
  {
    displayName: 'Parameters',
    name: 'getRecordParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    options: [
      // Imported fetch options
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,

      // Imported common options
      saveArgumentParameter,
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
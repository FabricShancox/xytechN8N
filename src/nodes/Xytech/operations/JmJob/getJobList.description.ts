import type { INodeProperties } from 'n8n-workflow';
import { jmJobFieldOptions } from '../../schemas/JmJob.fields';
// NOTE: queryCustomField is now in params.ui, so the old import is redundant if not removed.
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';

// ⬅️ Import from modular files 
import {
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
  listPageSizeParameter,
  listPageParameter,
} from '../../utils/parameters/ui/params.parameters'; 
import {
  customQueryParamsParameter,
  customHeadersParameter,
  saveArgumentParameter,
} from '../../utils/parameters/ui/params.headers'; 
import {
  createSortParameter,
  createQueryBuilder,
  createResultColumnsStandardFields,
} from '../../utils/parameters/ui/params.fields'; 
import {
  queryCustomField, // NOTE: Moved from query.description.ts to params.ui.ts
  useCustomQueryToggle,
  useCustomResultColumnsToggle,
} from '../../utils/parameters/ui/params.ui'; 

// Instantiate reusable fields using the schema options
const sortParameter = createSortParameter(jmJobFieldOptions);
const queryBuilderParameter = createQueryBuilder(jmJobFieldOptions);
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(jmJobFieldOptions);


export const jobsGetJobListDescription: INodeProperties[] = [
  // Query UI (top-level)
  // Use Custom Query Toggle (Imported)
  {
    ...useCustomQueryToggle,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },
  
  // Custom Query Field (Imported)
  { ...queryCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], useCustomQuery: [true] } } },
  
  // Query Builder (Imported)
  {
    ...queryBuilderParameter,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], useCustomQuery: [false] } },
  },
  
  // Result Columns (top-level)
  // Use Custom Result Columns Toggle (Imported)
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },
  
  // Result Columns Standard Fields (Imported)
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the JmJob schema to include in the job list.',
    displayOptions: {
      show: {
        resource: ['jobs'],
        operation: ['getJobList'],
        useCustomResultColumns: [false],
      },
    },
  },
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: ['jobs'],
        operation: ['getJobList'],
        useCustomResultColumns: [true],
      },
    },
  },
  
  // Pagination (top-level) - Imported
  {
    ...listPageSizeParameter,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },
  {
    ...listPageParameter,
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
  },
  
  // Optional parameters (collection) — using imported fragments
  {
    displayName: 'Parameters',
    name: 'getListParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    options: [
      // Imported fetch options
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,

      // Imported Sort
      sortParameter,
      
      // Imported common options
      saveArgumentParameter,
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
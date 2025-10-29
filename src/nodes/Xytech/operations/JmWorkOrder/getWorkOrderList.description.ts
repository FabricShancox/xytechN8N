import type { INodeProperties } from 'n8n-workflow';
import { jmWorkOrderFieldOptions } from '../../schemas/JmWorkOrder.fields'; // ⬅️ Work Order Schema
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
  queryCustomField, 
  useCustomQueryToggle,
  useCustomResultColumnsToggle,
} from '../../utils/parameters/ui/params.ui'; 

// Instantiate reusable fields using the Work Order schema options
const sortParameter = createSortParameter(jmWorkOrderFieldOptions);
const queryBuilderParameter = createQueryBuilder(jmWorkOrderFieldOptions);
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(jmWorkOrderFieldOptions);

const RESOURCE = 'workOrder';
const OPERATION = 'getWorkOrderList';

export const workOrderGetListDescription: INodeProperties[] = [
  // Query UI (top-level)
  {
    ...useCustomQueryToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  { ...queryCustomField, displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [true] } } },
  
  // Query Builder (Imported)
  {
    ...queryBuilderParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [false] } },
  },
  
  // Result Columns (top-level)
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  
  // Result Columns Standard Fields (Imported)
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the JmWorkOrder schema to include in the list.', // ⬅️ Work Order schema
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomResultColumns: [false],
      },
    },
  },
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomResultColumns: [true],
      },
    },
  },
  
  // Pagination (top-level) - Imported
  {
    ...listPageSizeParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...listPageParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  
  // Optional parameters (collection) — using imported fragments
  {
    displayName: 'Parameters',
    name: 'getListParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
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
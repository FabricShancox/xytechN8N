import type { INodeProperties } from 'n8n-workflow';
import { jmWorkOrderFieldOptions } from '../../schemas/JmWorkOrder.fields';
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description'; 

// ⬅️ Import from modular files
import {
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
} from '../../utils/parameters/ui/params.parameters';
import {
  customQueryParamsParameter,
  customHeadersParameter,
  saveArgumentParameter,
} from '../../utils/parameters/ui/params.headers';
import {
  createResultColumnsStandardFields,
} from '../../utils/parameters/ui/params.fields'; 
import {
  useCustomResultColumnsToggle,
} from '../../utils/parameters/ui/params.ui'; 

// Instantiate reusable fields using the Work Order schema options
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(jmWorkOrderFieldOptions);


export const workOrderGetDescription: INodeProperties[] = [
  {
    displayName: 'Work Order No Seq',
    name: 'wo_no_seq',
    type: 'string',
    required: true,
    default: '',
    description: 'The wo_no_seq key for the Work Order to retrieve',
    displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
  },

  // 👇 Top-level resultColumns UI 
  
  // Use Custom Result Columns Toggle (Imported)
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
  },
  
  // Result Columns Standard Fields (Imported and configured)
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the JmWorkOrder schema to include under "jm_work_order".',
    displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'], useCustomResultColumns: [false] } },
  },
  
  // Result Columns Custom Field (Existing utility file import)
  { ...resultColumnsCustomField, displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'], useCustomResultColumns: [true] } } },

  // Collapsed optional parameters — fully using imported fragments
  {
    displayName: 'Parameters',
    name: 'getRecordParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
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
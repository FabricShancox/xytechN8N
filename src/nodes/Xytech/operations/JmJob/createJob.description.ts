import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow'; // <-- Corrected import to use INodePropertyCollection
import { jmJobFieldOptions } from '../../schemas/JmJob.fields';
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
  createFieldsToUpdateParameter,
} from '../../utils/parameters/ui/commonParameters';

// Helper function to safely clone and modify the structure for the 'create' context
function cloneAndModifyFixedCollection(param: INodeProperties): INodeProperties {
    // 1. Assert the parameter as the full INodeProperties type we expect
    const p = param as INodeProperties;

    // 2. Safely assert and grab the inner fixedCollection options structure
    // We assert that p.options is an array of INodePropertyCollection (the closest available type)
    const optionsArray = p.options as INodePropertyCollection[] | undefined;

    // 3. Perform the necessary property overrides for the create context
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';

    // 4. Modify the nested displayName property
    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        // Assert the inner element to ensure displayName property is accessible
        (optionsArray[0] as INodePropertyCollection).displayName = 'Add New Field…';
    }

    return p;
}

// 1. Instantiate the reusable parameter
const additionalFieldsParameter = createFieldsToUpdateParameter(jmJobFieldOptions);

// 2. Modify the parameter using the safe helper function
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);


export const jobsCreateJobDescription: INodeProperties[] = [
  {
    displayName: 'Job Description',
    name: 'job_desc',
    type: 'string',
    required: true,
    default: '',
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },
  {
    displayName: 'Customer ID',
    name: 'cust_id',
    type: 'string',
    required: true,
    default: '',
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },
  {
    displayName: 'Job Type No',
    name: 'job_type_no',
    type: 'number',
    required: true,
    default: 1,
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },
  {
    displayName: 'Status',
    name: 'status_code',
    type: 'string',
    required: true,
    default: 'Y',
    description: 'Maps to Active.status_code',
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },

  // Additional Fields (Now Imported and configured)
  {
    ...modifiedAdditionalFieldsParameter,
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },

  // Custom Fields Toggle (Imported)
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the JmJob schema',
    displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
  },

  // Custom Fields Collection (Imported)
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['jobs'],
        operation: ['createJob'],
        addCustomFields: [true],
      },
    },
  },
];
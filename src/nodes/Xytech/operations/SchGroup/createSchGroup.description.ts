import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';
// Corrected schema file path to ../../schemas/SchGroup.fields
import { schGroupFieldOptions } from '../../schemas/SchGroup.fields';

// Importing field structure from params.fields (Correct Location)
import {
  createFieldsToUpdateParameter, 
} from '../../utils/parameters/ui/params.fields'; 

// Importing toggles and custom fields from params.ui (Correct Location)
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui'; 

// 🆕 Import SaveArgument + Custom Headers
import {
  saveArgumentParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';

// Helper function to safely clone and modify the structure for the 'create' context
// NOTE: This function's logic remains correct as it's purely for renaming the fields.
function cloneAndModifyFixedCollection(param: INodeProperties): INodeProperties {
    // 1. Assert the parameter as the full INodeProperties type we expect
    const p = param as INodeProperties;

    // 2. Safely assert and grab the inner fixedCollection options structure
    const optionsArray = p.options as INodePropertyCollection[] | undefined;

    // 3. Perform the necessary property overrides for the create context
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';

    // 4. Modify the nested displayName property
    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        (optionsArray[0] as INodePropertyCollection).displayName = 'Add New Field…';
    }

    return p;
}

// 1. Instantiate the reusable parameter using the Scheduling Group schema
const additionalFieldsParameter = createFieldsToUpdateParameter(schGroupFieldOptions);

// 2. Modify the parameter using the safe helper function
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);

export const schGroupCreateDescription: INodeProperties[] = [
  // Required Core Fields

    {
    displayName: 'Group Code',
    name: 'group_code',
    type: 'string',
    required: true,
    default: '',
    displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
  },
  {
    displayName: 'Group Description',
    name: 'group_desc',
    type: 'string',
    required: true,
    default: '',
    displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
  },
  
  // Reusable Additional Fields (Schema-backed)
  {
    ...modifiedAdditionalFieldsParameter,
    displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
  },

  // Custom Fields Toggle (Imported)
  {
    ...addCustomFieldsToggle,
    description: 'Enable to add fields that are not present in the SchGroup schema',
    displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
  },

  // 🆕 Custom Headers (paired with Save Argument)
  {
    ...customHeadersParameter,
    displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
  },

  // Custom Fields Collection (Imported)
  {
    ...createCustomFieldsCollection,
    displayOptions: {
      show: {
        resource: ['schGroup'],
        operation: ['createSchGroup'],
        addCustomFields: [true],
      },
    },
  },
];
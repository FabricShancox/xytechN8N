"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsCreateJobDescription = void 0;
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
const commonParameters_1 = require("../../utils/parameters/ui/commonParameters");
// Helper function to safely clone and modify the structure for the 'create' context
function cloneAndModifyFixedCollection(param) {
    // 1. Assert the parameter as the full INodeProperties type we expect
    const p = param;
    // 2. Safely assert and grab the inner fixedCollection options structure
    // We assert that p.options is an array of INodePropertyCollection (the closest available type)
    const optionsArray = p.options;
    // 3. Perform the necessary property overrides for the create context
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';
    // 4. Modify the nested displayName property
    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        // Assert the inner element to ensure displayName property is accessible
        optionsArray[0].displayName = 'Add New Field…';
    }
    return p;
}
// 1. Instantiate the reusable parameter
const additionalFieldsParameter = (0, commonParameters_1.createFieldsToUpdateParameter)(JmJob_fields_1.jmJobFieldOptions);
// 2. Modify the parameter using the safe helper function
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);
exports.jobsCreateJobDescription = [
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
        ...commonParameters_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the JmJob schema',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    // Custom Fields Collection (Imported)
    {
        ...commonParameters_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['jobs'],
                operation: ['createJob'],
                addCustomFields: [true],
            },
        },
    },
];

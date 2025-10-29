"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workOrderCreateDescription = void 0;
// Corrected schema file path to ../../schemas/JmWorkOrder.fields
const JmWorkOrder_fields_1 = require("../../schemas/JmWorkOrder.fields");
// Importing field structure from params.fields (Correct Location)
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
// Importing toggles and custom fields from params.ui (Correct Location)
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// 🆕 Import SaveArgument + Custom Headers
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
// Helper function to safely clone and modify the structure for the 'create' context
// NOTE: This function's logic remains correct as it's purely for renaming the fields.
function cloneAndModifyFixedCollection(param) {
    // 1. Assert the parameter as the full INodeProperties type we expect
    const p = param;
    // 2. Safely assert and grab the inner fixedCollection options structure
    const optionsArray = p.options;
    // 3. Perform the necessary property overrides for the create context
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';
    // 4. Modify the nested displayName property
    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        optionsArray[0].displayName = 'Add New Field…';
    }
    return p;
}
// 1. Instantiate the reusable parameter using the Work Order schema
const additionalFieldsParameter = (0, params_fields_1.createFieldsToUpdateParameter)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
// 2. Modify the parameter using the safe helper function
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);
exports.workOrderCreateDescription = [
    // Required Core Fields
    {
        displayName: 'Work Order Description',
        name: 'wo_desc',
        type: 'string',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    {
        displayName: 'Work Order Type No',
        name: 'wo_type_no',
        type: 'number',
        required: true,
        default: 1,
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    {
        displayName: 'Order Start Date/Time',
        name: 'wo_begin_dt',
        type: 'dateTime',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    {
        displayName: 'Order End Date/Time',
        name: 'wo_end_dt',
        type: 'dateTime',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // Optional Core Field
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'number',
        required: false,
        default: null,
        description: 'Maps to the parent job',
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // Reusable Additional Fields (Schema-backed)
    {
        ...modifiedAdditionalFieldsParameter,
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // Custom Fields Toggle (Imported)
    {
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the JmWorkOrder schema',
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // 🆕 Save Argument (appears after toggle, grouped with Custom Headers)
    {
        ...params_headers_1.saveArgumentParameter,
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // 🆕 Custom Headers (paired with Save Argument)
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['workOrder'], operation: ['createWorkOrder'] } },
    },
    // Custom Fields Collection (Imported)
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['workOrder'],
                operation: ['createWorkOrder'],
                addCustomFields: [true],
            },
        },
    },
];

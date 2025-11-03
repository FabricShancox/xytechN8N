"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schGroupCreateDescription = void 0;
// Corrected schema file path to ../../schemas/SchGroup.fields
const SchGroup_fields_1 = require("../../schemas/SchGroup.fields");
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
// 1. Instantiate the reusable parameter using the Scheduling Group schema
const additionalFieldsParameter = (0, params_fields_1.createFieldsToUpdateParameter)(SchGroup_fields_1.schGroupFieldOptions);
// 2. Modify the parameter using the safe helper function
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);
exports.schGroupCreateDescription = [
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
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the SchGroup schema',
        displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
    },
    // 🆕 Custom Headers (paired with Save Argument)
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['schGroup'], operation: ['createSchGroup'] } },
    },
    // Custom Fields Collection (Imported)
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['schGroup'],
                operation: ['createSchGroup'],
                addCustomFields: [true],
            },
        },
    },
];

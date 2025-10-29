"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchCustomFieldsCollection = exports.createCustomFieldsCollection = exports.queryCustomField = exports.addCustomFieldsToggle = exports.useCustomResultColumnsToggle = exports.useCustomQueryToggle = void 0;
// --- Toggles ---
/** Boolean toggle for enabling Custom Query JSON input (from query.description.ts). */
exports.useCustomQueryToggle = {
    displayName: 'Use Custom Query',
    name: 'useCustomQuery',
    type: 'boolean',
    default: false,
    description: 'Enable to use a custom query instead of the query builder',
};
/** Boolean toggle for enabling Custom Result Columns JSON input. */
exports.useCustomResultColumnsToggle = {
    displayName: 'Use Custom Result Columns',
    name: 'useCustomResultColumns',
    type: 'boolean',
    default: false,
    description: 'Enable to provide custom resultColumns JSON instead of selecting fields',
};
/** Boolean toggle for enabling custom fields (Create/Patch). */
exports.addCustomFieldsToggle = {
    displayName: 'Add Custom Fields',
    name: 'addCustomFields',
    type: 'boolean',
    default: false,
    description: 'Enable to add fields that are not present in the JmJob schema',
};
// --- Custom Inputs ---
/** Custom Query JSON Field (from query.description.ts). */
exports.queryCustomField = {
    displayName: 'Query (Custom JSON)',
    name: 'listQueryCustom', // Note: name 'listQueryCustom' is used in getJobList.execute.ts
    type: 'json',
    default: '{}',
    required: true,
    description: 'Example: {"job_no":{"$gte":100}}',
    // NOTE: displayOptions for listQueryMode should be set in the consuming file if needed
};
/** Custom fields collection structure for Create/Patch (uses fieldId). */
exports.createCustomFieldsCollection = {
    displayName: 'Custom Fields',
    name: 'customFields',
    type: 'fixedCollection',
    typeOptions: { multipleValues: true },
    default: {},
    placeholder: 'Add Custom Field',
    description: 'Add arbitrary fields not defined in the JmJob schema',
    options: [
        {
            name: 'field',
            displayName: 'Field',
            values: [
                { displayName: 'Field ID', name: 'fieldId', type: 'string', default: '', placeholder: 'custom_field_id' },
                { displayName: 'Value', name: 'value', type: 'string', default: '', description: 'Value to set for the custom field' },
            ],
        },
    ],
};
/** Custom fields collection structure for Patch (uses name). */
exports.patchCustomFieldsCollection = {
    displayName: 'Custom Fields',
    name: 'customFields',
    type: 'fixedCollection',
    typeOptions: { multipleValues: true },
    default: {},
    placeholder: 'Add Custom Field',
    options: [
        {
            name: 'field',
            displayName: 'Custom Field',
            values: [
                { displayName: 'Name', name: 'name', type: 'string', default: '', placeholder: 'custom_field_id' },
                { displayName: 'Value', name: 'value', type: 'string', default: '', description: 'New value for the custom field' },
            ],
        },
    ],
};

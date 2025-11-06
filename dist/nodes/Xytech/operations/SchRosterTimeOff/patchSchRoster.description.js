"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schRosterTimeOffPatchDescription = void 0;
// Schema-backed field options for SchRosterTimeOff
const SchRosterTimeOff_fields_1 = require("../../schemas/SchRosterTimeOff.fields");
// UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Optional headers
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to rename/retitle the fixedCollection parameter */
function retitleParameter(param, name, displayName) {
    const p = { ...param };
    const optionsArray = p.options;
    p.name = name;
    p.displayName = displayName;
    p.placeholder = 'Add Field…';
    if (optionsArray && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add Field…';
        p.options[0] = first;
    }
    return p;
}
// ✅ Pass FieldOptionsFn directly (do NOT wrap in a function)
const baseFieldsToUpdate = (0, params_fields_1.createFieldsToUpdateParameter)(SchRosterTimeOff_fields_1.schRosterTimeOffFieldOptions);
const fieldsToUpdateParam = retitleParameter(baseFieldsToUpdate, 'additionalFields', 'Fields to Update');
exports.schRosterTimeOffPatchDescription = [
    // --- Required identifier ---
    {
        displayName: 'Transaction No',
        name: 'trx_no',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1253982',
        description: 'Transaction number (trx_no) for the roster entry to update.',
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
        },
    },
    // --- Schema-backed fields ---
    {
        ...fieldsToUpdateParam,
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
        },
    },
    // --- Optional custom fields ---
    {
        ...params_ui_1.addCustomFieldsToggle,
        displayName: 'Add Custom Fields',
        description: 'Enable to include custom fields not in the SchRosterTimeOff schema.',
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
        },
    },
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayName: 'Custom Fields',
        displayOptions: {
            show: {
                resource: ['schRosterTimeOff'],
                operation: ['patchSchRosterTimeOff'],
                addCustomFields: [true],
            },
        },
    },
    // --- Optional headers ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
        },
    },
];

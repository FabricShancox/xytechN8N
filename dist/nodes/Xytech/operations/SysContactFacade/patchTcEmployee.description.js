"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tcEmployeePatchDescription = void 0;
// Schema-backed field options for TcEmployee (FUNCTION form)
const TcEmployee_fields_1 = require("../../schemas/TcEmployee.fields");
// Reuse shared UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// SaveArgument + Custom Headers
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to clone & retitle the fixedCollection for "patch" context */
function cloneAndModifyFixedCollection(param) {
    const p = { ...param };
    const optionsArray = p.options;
    p.displayName = 'Fields to Update';
    p.name = 'additionalFields';
    p.placeholder = 'Add Field…';
    if (optionsArray && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add Field…';
        p.options[0] = first;
    }
    return p;
}
// ✅ Pass the FieldOptionsFn directly (no wrapping/calling)
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(TcEmployee_fields_1.tcEmployeeFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);
exports.tcEmployeePatchDescription = [
    // --- Identifier ---
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        required: true,
        default: '',
        placeholder: '',
        description: 'Unique list id',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
    },
    // --- Schema-backed fields to update ---
    {
        ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
    },
    // --- Toggle for custom (free-form) fields ---
    {
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the TcEmployee schema',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
    },
    // --- Custom fields collection (only if toggle on) ---
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['patchTcEmployee'],
                addCustomFields: [true],
            },
        },
    },
    // --- Custom Headers (paired near Save Argument) ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchTcEmployee'] } },
    },
];

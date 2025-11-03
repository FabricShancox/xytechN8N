"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysAddressPatchDescription = void 0;
// Schema-backed field options for SysAddress (ARRAY form)
const SysAddress_fields_1 = require("../../schemas/SysAddress.fields");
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
// ✅ Wrap the array as a FieldOptionsFn to satisfy the type
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(() => SysAddress_fields_1.sysAddressFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);
exports.sysAddressPatchDescription = [
    // --- Identifier ---
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        required: true,
        default: '',
        placeholder: '',
        description: 'Unique list_id for the address.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
    },
    // --- Schema-backed fields to update ---
    {
        ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
    },
    // --- Toggle for custom (free-form) fields ---
    {
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the SysAddress schema',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
    },
    // --- Custom fields collection (only if toggle on) ---
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['patchSysAddress'],
                addCustomFields: [true],
            },
        },
    },
    // --- Save Argument (generic actions like Actualize, Post, etc) ---
    {
        ...params_headers_1.saveArgumentParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
    },
    // --- Custom Headers (paired near Save Argument) ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchSysAddress'] } },
    },
];

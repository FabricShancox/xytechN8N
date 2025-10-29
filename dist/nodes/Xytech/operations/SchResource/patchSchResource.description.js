"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourcePatchDescription = void 0;
// Schema-backed field options for SchResource
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
// Reuse shared UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// 🧩 SaveArgument + Custom Headers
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
// 1️⃣ Schema-backed “Fields to Update”
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(SchResource_fields_1.schResourceFieldOptions);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);
exports.schResourcePatchDescription = [
    // --- Identifier ---
    {
        displayName: 'Resource Code',
        name: 'resource_code',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. VIDEO01',
        description: 'Unique code for the scheduling resource (max 10 characters).',
        displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
    },
    // --- Schema-backed fields to update ---
    {
        ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
    },
    // --- Toggle for custom (free-form) fields ---
    {
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the SchResource schema',
        displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
    },
    // --- Custom fields collection (only if toggle on) ---
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['schResource'],
                operation: ['patchSchResource'],
                addCustomFields: [true],
            },
        },
    },
    // --- Save Argument (generic actions like Actualize, Post, etc) ---
    {
        ...params_headers_1.saveArgumentParameter,
        displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
    },
    // --- Custom Headers (paired near Save Argument) ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['schResource'], operation: ['patchSchResource'] } },
    },
];

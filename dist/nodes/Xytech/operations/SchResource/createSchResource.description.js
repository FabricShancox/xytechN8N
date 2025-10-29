"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourceCreateDescription = void 0;
// ✅ Use the SchResource schema options you generated
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
// Reuse shared UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Custom Headers (shown next to Save Argument)
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to clone & retitle the fixedCollection for "create" context */
function cloneAndModifyFixedCollection(param) {
    const p = { ...param };
    const optionsArray = p.options;
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';
    if (optionsArray && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add New Field…';
        p.options[0] = first;
    }
    return p;
}
// 1) Build the reusable Additional Fields param from the SchResource schema
const additionalFieldsParameter = (0, params_fields_1.createFieldsToUpdateParameter)(SchResource_fields_1.schResourceFieldOptions);
// 2) Retitle for the create form
const modifiedAdditionalFieldsParameter = cloneAndModifyFixedCollection(additionalFieldsParameter);
exports.schResourceCreateDescription = [
    // --- Core SchResource fields (keep minimal; others via Additional Fields) ---
    {
        displayName: 'Resource Code',
        name: 'resource_code',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. VIDEO01',
        description: 'Unique code for the scheduling resource (max 10 characters).',
        typeOptions: { // UI-only hint; enforce in execute file
        // n8n has no hard char limit for strings; enforce in execute
        },
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    {
        displayName: 'Resource Description',
        name: 'resource_desc',
        type: 'string',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    // --- Save Argument: Group Code (appears after toggle, grouped with Custom Headers) ---
    {
        displayName: 'Group Code',
        name: 'group_code',
        type: 'string',
        default: '',
        placeholder: '',
        description: 'Sets SaveArgument header {"GroupCode":"<code>"} to assign a default group for this resource.',
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    // --- Schema-backed Additional Fields (SchResource) ---
    {
        ...modifiedAdditionalFieldsParameter,
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    // --- Custom Fields toggle (free-form) ---
    {
        ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the SchResource schema',
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    // --- Custom Headers (paired with Save Argument) ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['schResource'], operation: ['createSchResource'] } },
    },
    // --- Custom Fields collection (shown only if toggle enabled) ---
    {
        ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['schResource'],
                operation: ['createSchResource'],
                addCustomFields: [true],
            },
        },
    },
];

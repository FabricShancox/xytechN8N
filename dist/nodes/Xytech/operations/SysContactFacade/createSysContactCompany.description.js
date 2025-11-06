"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysContactCreateCompanyDescription = void 0;
// Reuse the same UI helpers you used in createJob
const commonParameters_1 = require("../../utils/parameters/ui/commonParameters");
// Use the SysContact schema options (sys_phone_list) to populate the company-level Additional Fields
const SysContactFacade_fields_1 = require("../../schemas/SysContactFacade.fields");
/**
 * Helper to safely clone and tweak a fixedCollection for the "create" context,
 * matching the pattern in your createJob description.
 */
function cloneAndModifyFixedCollection(param) {
    const p = { ...param };
    const optionsArray = p.options;
    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';
    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add New Field…';
        p.options = [first, ...optionsArray.slice(1)];
    }
    return p;
}
// 1) Build a reusable "Additional Fields" param from the schema options
const additionalFieldsBase = (0, commonParameters_1.createFieldsToUpdateParameter)(SysContactFacade_fields_1.sysContactFieldOptions);
// 2) Modify it for the create context (same as in createJob)
const additionalFieldsParam = cloneAndModifyFixedCollection(additionalFieldsBase);
exports.sysContactCreateCompanyDescription = [
    // Hidden operation key (bind to resource/op)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'hidden',
        default: 'createContactCompany',
        displayOptions: { show: { resource: ['sysContactFacade'] } },
    },
    // ── Core Company Fields ──────────────────────────────────────────────────────
    {
        displayName: 'Company Name',
        name: 'company_name',
        type: 'string',
        required: true,
        default: '',
        description: 'Name of the company to create.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        default: '',
        placeholder: 'Optional: Max 10 Chars, leave blank to auto-assign',
        description: 'If empty, Xytech will auto assign the ID',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    // ── Profile Toggles ─────────────────────────────────────────────────────────
    {
        displayName: 'Create Customer Profile',
        name: 'createCustomerProfile',
        type: 'boolean',
        default: false,
        description: '',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    // ── Customer Profile (visible when toggle ON) ───────────────────────────────
    {
        displayName: 'Customer Term No',
        name: 'term_no', // kept as root-level for compatibility with your current execute
        type: 'number',
        required: true,
        default: 1,
        description: 'Payment terms ID',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactCompany'],
                createCustomerProfile: [true],
            },
        },
    },
    // ── Vendor Toggle ───────────────────────────────────────────────────────────
    {
        displayName: 'Create Vendor Profile',
        name: 'createVendorProfile',
        type: 'boolean',
        default: false,
        description: '',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    // ── Vendor fields (flat, like Customer) ──────────────────────────────────────
    {
        displayName: 'Vendor Term No',
        name: 'vendor_term_no',
        type: 'number',
        required: true,
        default: 1, // ✅ default shows and is used
        description: 'Payment terms ID for vendor',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactCompany'],
                createVendorProfile: [true],
            },
        },
    },
    {
        displayName: 'AP Account No',
        name: 'ap_account_no',
        type: 'number',
        required: true,
        default: 1, // ✅ default shows and is used
        description: 'Accounts Payable account number.',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactCompany'],
                createVendorProfile: [true],
            },
        },
    },
    // ── Company-level Additional Fields (schema-driven like createJob) ──────────
    {
        ...additionalFieldsParam,
        displayName: 'Additional Contact Fields…',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    // ── Custom Fields Toggle and Collection (same pattern as createJob) ─────────
    {
        ...commonParameters_1.addCustomFieldsToggle,
        displayName: 'Add Custom Contact Fields…',
        description: 'Enable to add fields not present in the SysContact schema.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
    {
        ...commonParameters_1.createCustomFieldsCollection,
        displayName: 'Custom Contact Fields',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactCompany'],
                addCustomFields: [true],
            },
        },
    },
    // ── Optional API Params (Headers, SaveArgument, etc.) ──────────────────────
    {
        displayName: 'Create Parameters',
        name: 'createParameters',
        type: 'collection',
        placeholder: 'Add Parameter',
        default: {},
        options: [
            {
                displayName: 'Custom Headers',
                name: 'customHeaders',
                type: 'fixedCollection',
                default: {},
                typeOptions: { multipleValues: true },
                options: [
                    {
                        name: 'header',
                        displayName: 'Header',
                        values: [
                            { displayName: 'Key', name: 'key', type: 'string', default: '' },
                            { displayName: 'Value', name: 'val', type: 'string', default: '' },
                        ],
                    },
                ],
            },
            {
                displayName: 'SaveArgument',
                name: 'saveArgument',
                type: 'json',
                default: '',
                description: 'Optional SaveArgument header for Xytech requests.',
            },
        ],
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
    },
];

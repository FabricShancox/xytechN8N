"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionCreateDescription = void 0;
// Schema-backed field options for JmWoTransaction
const JmWoTransaction_fields_1 = require("../../schemas/JmWoTransaction.fields");
// Reuse shared UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Optional: request-level headers (if needed)
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to clone/retitle the fixedCollection for nested record use */
function cloneForRecord(param, name, displayName) {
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
// Create reusable “Additional Fields” parameter for each transaction
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
const recordAdditionalFields = cloneForRecord(baseAdditionalFields, 'recordAdditionalFields', 'Additional Fields');
exports.jmWoTransactionCreateDescription = [
    // --- Core: Parent Work Order ---
    {
        displayName: 'Work Order No',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        description: 'Parent Work Order number/sequence (e.g. 1139978-1)',
        displayOptions: {
            show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
        },
    },
    // --- New Multi-record Transactions ---
    {
        displayName: 'Transactions',
        name: 'transactions',
        type: 'fixedCollection',
        description: 'Add one or more resource transactions',
        typeOptions: {
            multipleValues: true,
            sortable: true,
            multipleValueButtonText: 'Add Transaction',
            itemLabel: '={{$value.resource_code || "Transaction"}}', // show code as header
        },
        default: {},
        options: [
            {
                name: 'transaction',
                displayName: 'Transaction',
                values: [
                    {
                        displayName: 'Resource Code',
                        name: 'resource_code',
                        type: 'string',
                        required: true,
                        default: '',
                        placeholder: 'e.g. SHANCOX',
                        description: 'Required. Will be sent as { resource_code: { resource_code: "..." } }',
                    },
                    {
                        displayName: 'Group Code',
                        name: 'group_code',
                        type: 'string',
                        default: '',
                        placeholder: 'Optional group code (e.g. SHXMIT)',
                        description: 'Optional. If set, will be included for this resource only.',
                    },
                    // Schema-backed fields per transaction
                    { ...recordAdditionalFields },
                    // Custom fields toggle + collection
                    {
                        ...params_ui_1.addCustomFieldsToggle,
                        name: 'recordAddCustomFields',
                        displayName: 'Add Custom Fields',
                        description: 'Enable to add fields not present in the JmWoTransaction schema',
                    },
                    {
                        ...params_ui_1.createCustomFieldsCollection,
                        name: 'recordCustomFields',
                        displayName: 'Custom Fields',
                        displayOptions: { show: { recordAddCustomFields: [true] } },
                    },
                ],
            },
        ],
        displayOptions: {
            show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
        },
    },
    // --- Optional request-level headers ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: {
            show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
        },
    },
];

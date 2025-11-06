"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionPatchDescription = void 0;
// schema-backed field options
const JmWoTransaction_fields_1 = require("../../schemas/JmWoTransaction.fields");
// UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// headers
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to clone/retitle the fixedCollection for nested use */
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
// Create reusable field parameter for each record
const baseFieldsToUpdate = (0, params_fields_1.createFieldsToUpdateParameter)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
const recordFieldsToUpdate = cloneForRecord(baseFieldsToUpdate, 'recordFieldsToUpdate', 'Fields to Update');
exports.jmWoTransactionPatchDescription = [
    // --- Core: Parent Work Order ---
    {
        displayName: 'Work Order No',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        description: 'Parent Work Order number/sequence (e.g. 1139981-1)',
        displayOptions: {
            show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
        },
    },
    // --- Multi-record PATCH grouping ---
    {
        displayName: 'Transactions to Update',
        name: 'transactions',
        type: 'fixedCollection',
        description: 'Update one or more transactions by their trx_no',
        typeOptions: {
            multipleValues: true,
            sortable: true,
            multipleValueButtonText: 'Add Transaction',
            itemLabel: '={{$value.trx_no || "Transaction"}}',
        },
        default: {},
        options: [
            {
                name: 'transaction',
                displayName: 'Transaction',
                values: [
                    {
                        displayName: 'Transaction No (trx_no)',
                        name: 'trx_no',
                        type: 'string',
                        required: true,
                        default: '',
                        placeholder: 'e.g. 1253982',
                        description: 'Required transaction identifier (trx_no) to update.',
                    },
                    // Schema-driven update fields
                    { ...recordFieldsToUpdate },
                    // Optional custom fields
                    {
                        ...params_ui_1.addCustomFieldsToggle,
                        name: 'recordAddCustomFields',
                        displayName: 'Add Custom Fields',
                        description: 'Enable to include custom fields for this transaction update.',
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
            show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
        },
    },
    // --- Optional headers ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: {
            show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
        },
    },
];

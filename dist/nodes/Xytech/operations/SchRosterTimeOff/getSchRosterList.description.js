"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionGetListDescription = void 0;
const JmWoTransaction_fields_1 = require("../../schemas/JmWoTransaction.fields");
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
// Common param fragments
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable fields using the JmWoTransaction schema options
const sortParameter = (0, params_fields_1.createSortParameter)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
const queryBuilderParameter = (0, params_fields_1.createQueryBuilder)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
const RESOURCE = 'jmWoTransaction';
const OPERATION = 'getJmWoTransactionList';
exports.jmWoTransactionGetListDescription = [
    // ── Query (top-level) ────────────────────────────────────────────────────────
    {
        ...params_ui_1.useCustomQueryToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...params_ui_1.queryCustomField,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [true] } },
    },
    {
        ...queryBuilderParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [false] } },
    },
    // ── Result Columns (top-level) ──────────────────────────────────────────────
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the JmWoTransaction schema to include in the list.',
        displayOptions: {
            show: {
                resource: [RESOURCE],
                operation: [OPERATION],
                useCustomResultColumns: [false],
            },
        },
    },
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: [RESOURCE],
                operation: [OPERATION],
                useCustomResultColumns: [true],
            },
        },
    },
    // ── Pagination (top-level) ─────────────────────────────────────────────────
    {
        ...params_parameters_1.listPageSizeParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...params_parameters_1.listPageParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    // ── Optional parameters (collection) ────────────────────────────────────────
    {
        displayName: 'Parameters',
        name: 'getListParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
        options: [
            // Fetch behavior
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // Sorting
            sortParameter,
            // Common request-level options
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

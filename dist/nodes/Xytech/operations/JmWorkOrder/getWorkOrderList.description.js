"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workOrderGetListDescription = void 0;
const JmWorkOrder_fields_1 = require("../../schemas/JmWorkOrder.fields"); // ⬅️ Work Order Schema
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
// ⬅️ Import from modular files 
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable fields using the Work Order schema options
const sortParameter = (0, params_fields_1.createSortParameter)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
const queryBuilderParameter = (0, params_fields_1.createQueryBuilder)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
const RESOURCE = 'workOrder';
const OPERATION = 'getWorkOrderList';
exports.workOrderGetListDescription = [
    // Query UI (top-level)
    {
        ...params_ui_1.useCustomQueryToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    { ...params_ui_1.queryCustomField, displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [true] } } },
    // Query Builder (Imported)
    {
        ...queryBuilderParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [false] } },
    },
    // Result Columns (top-level)
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    // Result Columns Standard Fields (Imported)
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the JmWorkOrder schema to include in the list.', // ⬅️ Work Order schema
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
    // Pagination (top-level) - Imported
    {
        ...params_parameters_1.listPageSizeParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...params_parameters_1.listPageParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    // Optional parameters (collection) — using imported fragments
    {
        displayName: 'Parameters',
        name: 'getListParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
        options: [
            // Imported fetch options
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // Imported Sort
            sortParameter,
            // Imported common options
            params_headers_1.saveArgumentParameter,
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

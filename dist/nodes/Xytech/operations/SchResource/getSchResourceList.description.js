"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourceGetListDescription = void 0;
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
// ⬅️ Import from modular files
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable fields using the SchResource schema options
const sortParameter = (0, params_fields_1.createSortParameter)(SchResource_fields_1.schResourceFieldOptions);
const queryBuilderParameter = (0, params_fields_1.createQueryBuilder)(SchResource_fields_1.schResourceFieldOptions);
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(SchResource_fields_1.schResourceFieldOptions);
const RESOURCE = 'schResource';
const OPERATION = 'getSchResourceList';
exports.schResourceGetListDescription = [
    // --- Query UI ---
    {
        ...params_ui_1.useCustomQueryToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...params_ui_1.queryCustomField,
        displayOptions: {
            show: {
                resource: [RESOURCE],
                operation: [OPERATION],
                useCustomQuery: [true],
            },
        },
    },
    {
        ...queryBuilderParameter,
        displayOptions: {
            show: {
                resource: [RESOURCE],
                operation: [OPERATION],
                useCustomQuery: [false],
            },
        },
    },
    // --- Result Columns ---
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the SchResource schema to include in the list.',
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
    // --- Pagination ---
    {
        ...params_parameters_1.listPageSizeParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    {
        ...params_parameters_1.listPageParameter,
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    },
    // --- Optional Parameters (Collection) ---
    {
        displayName: 'Parameters',
        name: 'getListParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
        options: [
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            sortParameter,
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

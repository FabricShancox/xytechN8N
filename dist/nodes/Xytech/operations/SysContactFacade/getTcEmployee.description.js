"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tcEmployeeGetDescription = void 0;
// TcEmployee schema-backed field options (for the Builder list)
// ⬇️ Use the *function* export, not the materialized array
const TcEmployee_fields_1 = require("../../schemas/TcEmployee.fields");
// Reusable UI fragments
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable “standard fields” builder using the TcEmployee schema
// (expects a FieldOptionsFn: () => { name: string; value: string }[])
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(TcEmployee_fields_1.tcEmployeeFieldOptions);
exports.tcEmployeeGetDescription = [
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        required: true,
        default: '',
        description: 'The list_id key for the Employee to retrieve (max 10 characters).',
        placeholder: '',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
    },
    // Use Custom Result Columns toggle
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
    },
    // Builder: pick fields from TcEmployee schema
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the TcEmployee schema to include under "tc_employee".',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['getTcEmployee'],
                useCustomResultColumns: [false],
            },
        },
    },
    // Custom JSON resultColumns
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['getTcEmployee'],
                useCustomResultColumns: [true],
            },
        },
    },
    // Collapsed optional parameters
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getTcEmployee'] } },
        options: [
            // Fetch toggles
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // Request-level options
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

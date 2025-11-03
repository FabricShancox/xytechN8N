"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schGroupGetDescription = void 0;
// SchGroup schema-backed field options (for the Builder list)
const SchGroup_fields_1 = require("../../schemas/SchGroup.fields");
// Reusable UI fragments
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable “standard fields” builder using the SchGroup schema
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(SchGroup_fields_1.schGroupFieldOptions);
exports.schGroupGetDescription = [
    {
        displayName: 'Group Code',
        name: 'group_code',
        type: 'string',
        required: true,
        default: '',
        description: 'The Group_code key for the Scheduling Group to retrieve (max 10 characters).',
        placeholder: 'e.g. VIDEO01',
        displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
    },
    // 👇 Top-level resultColumns UI (same pattern as Work Order)
    // Use Custom Result Columns toggle
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
    },
    // Builder: pick fields from SchGroup schema
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the SchGroup schema to include under "sch_group".',
        displayOptions: {
            show: {
                resource: ['schGroup'],
                operation: ['getSchGroup'],
                useCustomResultColumns: [false],
            },
        },
    },
    // Custom JSON resultColumns
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: ['schGroup'],
                operation: ['getSchGroup'],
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
        displayOptions: { show: { resource: ['schGroup'], operation: ['getSchGroup'] } },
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

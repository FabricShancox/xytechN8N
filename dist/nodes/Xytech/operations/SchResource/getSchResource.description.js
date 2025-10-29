"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourceGetDescription = void 0;
// SchResource schema-backed field options (for the Builder list)
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
// Reusable UI fragments
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable “standard fields” builder using the SchResource schema
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(SchResource_fields_1.schResourceFieldOptions);
exports.schResourceGetDescription = [
    {
        displayName: 'Resource Code',
        name: 'resource_code',
        type: 'string',
        required: true,
        default: '',
        description: 'The resource_code key for the Scheduling Resource to retrieve (max 10 characters).',
        placeholder: 'e.g. VIDEO01',
        displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
    },
    // 👇 Top-level resultColumns UI (same pattern as Work Order)
    // Use Custom Result Columns toggle
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
    },
    // Builder: pick fields from SchResource schema
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the SchResource schema to include under "sch_resource".',
        displayOptions: {
            show: {
                resource: ['schResource'],
                operation: ['getSchResource'],
                useCustomResultColumns: [false],
            },
        },
    },
    // Custom JSON resultColumns
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: ['schResource'],
                operation: ['getSchResource'],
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
        displayOptions: { show: { resource: ['schResource'], operation: ['getSchResource'] } },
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

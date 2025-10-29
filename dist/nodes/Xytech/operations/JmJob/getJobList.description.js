"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsGetJobListDescription = void 0;
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
// NOTE: queryCustomField is now in params.ui, so the old import is redundant if not removed.
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
// ⬅️ Import from modular files 
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable fields using the schema options
const sortParameter = (0, params_fields_1.createSortParameter)(JmJob_fields_1.jmJobFieldOptions);
const queryBuilderParameter = (0, params_fields_1.createQueryBuilder)(JmJob_fields_1.jmJobFieldOptions);
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(JmJob_fields_1.jmJobFieldOptions);
exports.jobsGetJobListDescription = [
    // Query UI (top-level)
    // Use Custom Query Toggle (Imported)
    {
        ...params_ui_1.useCustomQueryToggle,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    // Custom Query Field (Imported)
    { ...params_ui_1.queryCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], useCustomQuery: [true] } } },
    // Query Builder (Imported)
    {
        ...queryBuilderParameter,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], useCustomQuery: [false] } },
    },
    // Result Columns (top-level)
    // Use Custom Result Columns Toggle (Imported)
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    // Result Columns Standard Fields (Imported)
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the JmJob schema to include in the job list.',
        displayOptions: {
            show: {
                resource: ['jobs'],
                operation: ['getJobList'],
                useCustomResultColumns: [false],
            },
        },
    },
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: ['jobs'],
                operation: ['getJobList'],
                useCustomResultColumns: [true],
            },
        },
    },
    // Pagination (top-level) - Imported
    {
        ...params_parameters_1.listPageSizeParameter,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    {
        ...params_parameters_1.listPageParameter,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    // Optional parameters (collection) — using imported fragments
    {
        displayName: 'Parameters',
        name: 'getListParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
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

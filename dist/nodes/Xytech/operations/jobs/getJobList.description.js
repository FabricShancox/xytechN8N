"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsGetJobListDescription = void 0;
const query_description_1 = require("../../utils/parameters/ui/query.description");
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
exports.jobsGetJobListDescription = [
    // Query UI (top-level)
    { ...query_description_1.queryModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } } },
    { ...query_description_1.queryCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], listQueryMode: ['custom'] } } },
    { ...query_description_1.queryBuilderCollection, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], listQueryMode: ['builder'] } } },
    // Pagination (top-level)
    {
        displayName: 'Page Size',
        name: 'listPageSize',
        type: 'number',
        typeOptions: { minValue: 1 },
        default: 25,
        required: true,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    {
        displayName: 'Page',
        name: 'listPage',
        type: 'number',
        typeOptions: { minValue: 1 },
        default: 1,
        required: true,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
    },
    // Result Columns (top-level)
    { ...resultColumns_description_1.resultColumnsModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } } },
    { ...resultColumns_description_1.resultColumnsBuilderFields, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], resultColumnsMode: ['builder'] } } },
    { ...resultColumns_description_1.resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'], resultColumnsMode: ['custom'] } } },
    // Optional parameters (collection) — keep only items without cross-dependencies
    {
        displayName: 'Parameters',
        name: 'getListParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['getJobList'] } },
        options: [
            { displayName: 'Alternate Key Handling', name: 'alternatekeyhandling', type: 'boolean', default: false },
            { displayName: 'Null Value Handling', name: 'nullvaluehandling', type: 'boolean', default: false },
            // Sorting
            {
                displayName: 'Sort',
                name: 'sort',
                type: 'fixedCollection',
                typeOptions: { multipleValues: true },
                default: {},
                options: [
                    {
                        name: 'by',
                        displayName: 'Field',
                        values: [
                            { displayName: 'Expression', name: 'expr', type: 'string', default: '', placeholder: 'job_desc desc' },
                        ],
                    },
                ],
            },
            // Headers & extra params
            { displayName: 'SaveArgument (Header, JSON)', name: 'saveArgument', type: 'json', default: '{}' },
            {
                displayName: 'Custom Query Params',
                name: 'customParams',
                type: 'fixedCollection',
                typeOptions: { multipleValues: true },
                default: {},
                options: [
                    {
                        name: 'param',
                        displayName: 'Param',
                        values: [
                            { displayName: 'Name', name: 'key', type: 'string', default: '' },
                            { displayName: 'Value', name: 'val', type: 'string', default: '' },
                        ],
                    },
                ],
            },
            {
                displayName: 'Custom Headers',
                name: 'customHeaders',
                type: 'fixedCollection',
                typeOptions: { multipleValues: true },
                default: {},
                options: [
                    {
                        name: 'header',
                        displayName: 'Header',
                        values: [
                            { displayName: 'Name', name: 'key', type: 'string', default: '' },
                            { displayName: 'Value', name: 'val', type: 'string', default: '' },
                        ],
                    },
                ],
            },
        ],
    },
];

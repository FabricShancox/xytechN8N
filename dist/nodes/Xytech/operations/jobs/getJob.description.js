"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsGetJobDescription = void 0;
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
exports.jobsGetJobDescription = [
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no key for the job to retrieve',
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    },
    // 👇 Top-level resultColumns UI (safe displayOptions)
    { ...resultColumns_description_1.resultColumnsModeField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } } },
    { ...resultColumns_description_1.resultColumnsBuilderFields, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], resultColumnsMode: ['builder'] } } },
    { ...resultColumns_description_1.resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], resultColumnsMode: ['custom'] } } },
    // Collapsed optional parameters — keep only items without cross-dependency
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
        options: [
            {
                displayName: 'Alternate Key Handling',
                name: 'alternatekeyhandling',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'Null Value Handling',
                name: 'nullvaluehandling',
                type: 'boolean',
                default: false,
            },
            {
                displayName: 'SaveArgument (Header, JSON)',
                name: 'saveArgument',
                type: 'json',
                default: '{}',
            },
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

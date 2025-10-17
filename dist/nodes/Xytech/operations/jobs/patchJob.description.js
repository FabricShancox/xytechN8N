"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsPatchJobDescription = void 0;
exports.jobsPatchJobDescription = [
    // Which job to patch
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no of the job to update',
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
    },
    // Optional core fields (not required for PATCH)
    {
        displayName: 'Core Fields',
        name: 'core',
        type: 'collection',
        placeholder: 'Set core job fields',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
        options: [
            {
                displayName: 'Job Description',
                name: 'job_desc',
                type: 'string',
                default: '',
                description: 'Maps to job_desc',
            },
            {
                displayName: 'Customer ID',
                name: 'cust_id',
                type: 'string',
                default: '',
                description: 'Maps to cust_id',
            },
            {
                displayName: 'Job Type No',
                name: 'job_type_no',
                type: 'number',
                default: 0,
                description: 'Maps to job_type_no',
            },
            {
                displayName: 'Status Code',
                name: 'status_code',
                type: 'string',
                default: '',
                description: 'Maps to active',
            },
            {
                displayName: 'Start Date',
                name: 'date_started',
                type: 'dateTime',
                default: '',
                description: 'Maps to date_started (normalized to YYYY-MM-DDT00:00:00)',
            },
        ],
    },
    // Additional ad-hoc fields (key/value)
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        description: 'Add any extra properties to include inside jm_job[0]',
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
        options: [
            {
                name: 'field',
                displayName: 'Add Field',
                values: [
                    { displayName: 'Field ID', name: 'fieldId', type: 'string', default: '', placeholder: 'e.g. project_code' },
                    { displayName: 'Value', name: 'value', type: 'string', default: '', placeholder: 'e.g. ABC123' },
                ],
            },
        ],
    },
    // Optional: headers/params like SaveArgument, custom headers/qs
    {
        displayName: 'Parameters',
        name: 'patchParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
        options: [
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

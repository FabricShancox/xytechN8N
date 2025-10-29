"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsPutJobDescription = void 0;
exports.jobsPutJobDescription = [
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no of the job to update',
        displayOptions: { show: { resource: ['jobs'], operation: ['putJob'] } },
    },
    {
        displayName: 'Core Fields',
        name: 'core',
        type: 'collection',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['putJob'] } },
        options: [
            { displayName: 'Job Description', name: 'job_desc', type: 'string', default: '', description: 'Maps to job_desc' },
            { displayName: 'Customer ID', name: 'cust_id', type: 'string', default: '', description: 'Maps to cust_id' },
            { displayName: 'Job Type', name: 'job_type_no', type: 'number', default: 0, description: 'Maps to job_type_no' },
            { displayName: 'Status Code', name: 'status_code', type: 'string', default: '', description: 'Maps to active' },
            { displayName: 'Start Date', name: 'date_started', type: 'dateTime', default: '', description: 'Maps to date_started (normalized to YYYY-MM-DDT00:00:00)' },
        ],
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['putJob'] } },
        options: [
            {
                name: 'field',
                displayName: 'Field',
                values: [
                    { displayName: 'Field ID', name: 'fieldId', type: 'string', default: '' },
                    { displayName: 'Value', name: 'value', type: 'string', default: '' },
                ],
            },
        ],
    },
];

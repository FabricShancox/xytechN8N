"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsCreateJobDescription = void 0;
exports.jobsCreateJobDescription = [
    {
        displayName: 'Job Description',
        name: 'job_desc',
        type: 'string',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'New File',
        name: 'job_desc',
        type: 'string',
        required: true,
        default: 'test',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Customer ID',
        name: 'cust_id',
        type: 'string',
        required: true,
        default: '',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Job Type No',
        name: 'job_type_no',
        type: 'number',
        required: true,
        default: 1,
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Status',
        name: 'status_code',
        type: 'string',
        required: true,
        default: 'Y',
        description: 'Maps to Active.status_code',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
            {
                name: 'field',
                displayName: 'Add New Field…',
                values: [
                    { displayName: 'Field ID', name: 'fieldId', type: 'string', default: '' },
                    { displayName: 'Value', name: 'value', type: 'string', default: '' },
                ],
            },
        ],
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
];

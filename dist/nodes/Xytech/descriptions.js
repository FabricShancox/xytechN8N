"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.properties = void 0;
exports.properties = [
    // Resource selector
    {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        options: [
            { name: 'Health', value: 'health' },
            { name: 'Jobs', value: 'jobs' },
        ],
        default: 'health',
    },
    // Health → Ping
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [{ name: 'Ping', value: 'ping' }],
        default: 'ping',
        displayOptions: { show: { resource: ['health'] } },
    },
    {
        displayName: 'Endpoint',
        name: 'endpoint',
        type: 'string',
        default: '/',
        description: 'Relative path to test, e.g. / or /api/version',
        displayOptions: { show: { resource: ['health'], operation: ['ping'] } },
    },
    {
        displayName: 'Timeout (ms)',
        name: 'timeout',
        type: 'number',
        typeOptions: { minValue: 1 },
        default: 60000,
        displayOptions: { show: { resource: ['health'], operation: ['ping'] } },
    },
    // Jobs → Get Job
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Get Job', value: 'getJob' },
            { name: 'Create Job', value: 'createJob' },
        ],
        default: 'getJob',
        displayOptions: { show: { resource: ['jobs'] } },
    },
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no key for the job to retrieve',
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    },
    // ▼ Add after the "Job Number" field
    {
        displayName: 'GET Parameters',
        name: 'getParams',
        type: 'collection',
        placeholder: 'Optional GET parameters',
        default: {},
        options: [
            // --- Standard toggles with defaults ---
            {
                displayName: 'Alternate Key Handling',
                name: 'alternatekeyhandling',
                type: 'boolean',
                default: false,
                description: 'Include alternate key fields (true) or ignore them for performance (false).',
            },
            {
                displayName: 'Null Value Handling',
                name: 'nullvaluehandling',
                type: 'boolean',
                default: false,
                description: 'Include null-value fields (true) or ignore them (false).',
            },
            // --- Result shape / filtering ---
            // --- Result columns (builder or custom) ---
            {
                displayName: 'Result Columns Mode',
                name: 'resultColumnsMode',
                type: 'options',
                default: 'builder',
                options: [
                    { name: 'Select Columns (Builder)', value: 'builder' },
                    { name: 'Custom JSON', value: 'custom' },
                ],
                description: 'Pick fields with a dropdown (Builder) or provide JSON manually (Custom).',
            },
            {
                displayName: 'Top-Level Columns (L)',
                name: 'resultColumnsL',
                type: 'multiOptions',
                default: [],
                options: [
                    // Suggest common Job fields; add more as you learn your schema
                    { name: 'job_no', value: 'job_no' },
                    { name: 'job_desc', value: 'job_desc' },
                    { name: 'cust_id', value: 'cust_id' },
                    { name: 'job_type_no', value: 'job_type_no' },
                    { name: 'status_code', value: 'status_code' },
                ],
                description: 'Columns returned for the top-level Job record.',
                displayOptions: { show: { resultColumnsMode: ['builder'] } },
            },
            {
                displayName: 'Sub-table Columns',
                name: 'resultColumnsSubTables',
                type: 'fixedCollection',
                typeOptions: { multipleValues: true },
                default: {},
                description: 'Add sub-tables and their columns (e.g., jm_work_order, mo_service_row).',
                displayOptions: { show: { resultColumnsMode: ['builder'] } },
                options: [
                    {
                        name: 'table',
                        displayName: 'Table',
                        values: [
                            {
                                displayName: 'Table Name',
                                name: 'tableName',
                                type: 'string',
                                default: '',
                                placeholder: 'e.g. jm_work_order',
                            },
                            {
                                displayName: 'Columns',
                                name: 'columns',
                                type: 'fixedCollection',
                                typeOptions: { multipleValues: true },
                                default: {},
                                options: [
                                    {
                                        name: 'column',
                                        displayName: 'Column',
                                        values: [
                                            {
                                                displayName: 'Field',
                                                name: 'field',
                                                type: 'string',
                                                default: '',
                                                placeholder: 'e.g. wo_desc',
                                            },
                                        ],
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                displayName: 'Result Columns (Custom JSON)',
                name: 'resultColumnsCustom',
                type: 'json',
                default: '{}',
                description: 'Full JSON object if you prefer to write it yourself. Example: {"L":["job_no","job_desc"],"jm_work_order":["wo_desc"]}',
                displayOptions: { show: { resultColumnsMode: ['custom'] } },
            },
            {
                displayName: 'Query (JSON)',
                name: 'query',
                type: 'json',
                default: '{}',
                description: 'JSON filters. Example: {"job_no":2} or {"wo_begin_dt":{"$range":["2023-12-01","2023-12-31"]}}',
            },
            // --- Pagination/sort (mostly useful for list ops; available here too) ---
            {
                displayName: 'Page Size',
                name: 'pageSize',
                type: 'number',
                typeOptions: { minValue: 1 },
                default: 50,
                description: 'Number of records per page.',
            },
            {
                displayName: 'Page',
                name: 'page',
                type: 'number',
                typeOptions: { minValue: 1 },
                default: 1,
                description: 'Page number to return.',
            },
            {
                displayName: 'Sort',
                name: 'sort',
                type: 'fixedCollection',
                typeOptions: { multipleValues: true },
                default: {},
                description: 'Each entry becomes one sort expression (e.g. "job_desc desc").',
                options: [
                    {
                        name: 'by',
                        displayName: 'Field',
                        values: [
                            {
                                displayName: 'Expression',
                                name: 'expr',
                                type: 'string',
                                default: '',
                                placeholder: 'e.g. job_desc desc',
                            },
                        ],
                    },
                ],
            },
            // --- Headers ---
            {
                displayName: 'SaveArgument (Header, JSON)',
                name: 'saveArgument',
                type: 'json',
                default: '{}',
                description: 'Sends header: SaveArgument: {"LoadTemplate":"2"} or {"BidApproval":"0"} etc.',
            },
            // --- Custom params / headers ---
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
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    },
    // Jobs → Create Job
    {
        displayName: 'Job Description',
        name: 'job_desc',
        type: 'string',
        required: true,
        default: '',
        description: 'Maps to job_desc',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Customer ID',
        name: 'cust_id',
        type: 'string',
        required: true,
        default: '',
        description: 'Maps to cust_id',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Job Type No',
        name: 'job_type_no',
        type: 'number',
        required: true,
        default: 1,
        description: 'Maps to job_type_no',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    {
        displayName: 'Status',
        name: 'status_code',
        type: 'string',
        required: true,
        default: "Y",
        description: 'Maps to status_code within the active () object',
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    },
    // Jobs → Create Job
    {
        displayName: 'Additional Fields',
        name: 'additionalFields',
        type: 'fixedCollection',
        typeOptions: {
            multipleValues: true,
        },
        default: {},
        description: 'Add extra properties to include inside jm_job[0]',
        options: [
            {
                // 👇 This controls the button label
                name: 'field',
                displayName: 'Add New Field...', // <— change this text
                values: [
                    {
                        displayName: 'Field ID',
                        name: 'fieldId',
                        type: 'string',
                        default: '',
                        placeholder: 'e.g. project_code',
                    },
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                        placeholder: 'e.g. ABC123',
                    },
                ],
            },
        ],
        displayOptions: { show: { resource: ['jobs'], operation: ['createJob'] } },
    }
];

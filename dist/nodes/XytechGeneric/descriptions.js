"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.properties = void 0;
exports.properties = [
    // Document
    {
        displayName: 'Document',
        name: 'document',
        type: 'options',
        typeOptions: { loadOptionsMethod: 'getDocumentOptions' },
        default: '',
        description: 'Top-level Xytech document (e.g. JmJob, Customer), from Swagger',
    },
    // Endpoint (depends on Document)
    {
        displayName: 'Endpoint',
        name: 'endpoint',
        type: 'options',
        typeOptions: {
            loadOptionsMethod: 'getEndpointOptionsForDoc',
            loadOptionsDependsOn: ['document'],
        },
        default: '',
        description: 'Concrete path for the selected document',
    },
    // Body — show only for POST
    {
        displayName: 'Body',
        name: 'body',
        type: 'fixedCollection',
        typeOptions: { multipleValues: false },
        default: {},
        options: [
            // ---- Core (structured fields) ----
            {
                name: 'core',
                displayName: 'Core Fields',
                values: [
                    {
                        displayName: 'Field',
                        name: 'field',
                        type: 'fixedCollection',
                        typeOptions: { multipleValues: true },
                        default: {},
                        options: [
                            {
                                name: 'item',
                                displayName: 'Item',
                                values: [
                                    {
                                        displayName: 'Field ID',
                                        name: 'fieldId',
                                        type: 'options',
                                        default: '',
                                        typeOptions: {
                                            loadOptionsMethod: 'getNonDateFieldNamesForDoc', // exclude DateTime fields from Core
                                            loadOptionsDependsOn: ['document', 'endpoint'],
                                            reloadOptions: true,
                                        },
                                    },
                                    { displayName: 'Value', name: 'value', type: 'string', default: '' },
                                ],
                            },
                        ],
                    },
                ],
            },
            // ---- Date Fields (with real date picker) ----
            {
                name: 'dateFields',
                displayName: 'Date Fields',
                values: [
                    {
                        displayName: 'Date Field',
                        name: 'dateField',
                        type: 'fixedCollection',
                        typeOptions: { multipleValues: true },
                        default: {},
                        options: [
                            {
                                name: 'item',
                                displayName: 'Item',
                                values: [
                                    {
                                        displayName: 'Field ID',
                                        name: 'fieldId',
                                        type: 'options',
                                        default: '',
                                        typeOptions: {
                                            loadOptionsMethod: 'getDateFieldNamesForDoc',
                                            loadOptionsDependsOn: ['document', 'endpoint'],
                                            reloadOptions: true,
                                        },
                                    },
                                    { displayName: 'Value', name: 'value', type: 'dateTime', default: '' },
                                ],
                            },
                        ],
                    },
                ],
            },
            // ---- Custom (raw JSON payload) ----
            {
                name: 'custom',
                displayName: 'Custom JSON',
                values: [
                    {
                        displayName: 'Payload',
                        name: 'payload',
                        type: 'json',
                        default: '{ }',
                        description: 'Provide a full JSON body to send to the endpoint. This replaces Core Fields.',
                    },
                ],
            },
        ],
    },
    // Fields (Alternate Key) — hidden for POST
    {
        displayName: 'Fields',
        name: 'fields',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
            {
                name: 'field',
                displayName: 'Field',
                values: [
                    {
                        displayName: 'Name',
                        name: 'name',
                        type: 'options',
                        default: '',
                        typeOptions: {
                            loadOptionsMethod: 'getFieldNamesForDoc',
                            loadOptionsDependsOn: ['document', 'endpoint'],
                            reloadOptions: true,
                        },
                    },
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                    },
                ],
            },
        ],
    },
    // Query Params — hidden for POST
    {
        displayName: 'Query Params',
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
    // Headers — show only for POST (you can remove displayOptions to always show)
    {
        displayName: 'Headers',
        name: 'headers',
        type: 'collection',
        default: {},
        options: [
            { displayName: 'SaveArgument (Header, JSON)', name: 'saveArgument', type: 'json', default: '{}' },
            {
                name: 'customHeaders',
                displayName: 'Custom Headers',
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

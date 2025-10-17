"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.queryBuilderCollection = exports.queryCustomField = exports.queryModeField = void 0;
exports.queryModeField = {
    displayName: 'Query Mode',
    name: 'listQueryMode',
    type: 'options',
    default: 'builder',
    required: true,
    options: [
        { name: 'Select Conditions (Builder)', value: 'builder' },
        { name: 'Custom JSON', value: 'custom' },
    ],
    description: 'Build a query with fields/operators, or provide raw JSON.',
};
exports.queryCustomField = {
    displayName: 'Query (Custom JSON)',
    name: 'listQueryCustom',
    type: 'json',
    default: '{}',
    required: true,
    description: 'Example: {"job_no":{"$gte":100}}',
    // NOTE: don’t add resource/operation displayOptions here; set them where you spread this field
    displayOptions: { show: { listQueryMode: ['custom'] } },
};
exports.queryBuilderCollection = {
    displayName: 'Query (Builder)',
    name: 'listQueryBuilder',
    type: 'fixedCollection',
    typeOptions: { multipleValues: true },
    required: true,
    default: {},
    description: 'Add one or more conditions',
    // NOTE: don’t add resource/operation displayOptions here; set them where you spread this field
    displayOptions: { show: { listQueryMode: ['builder'] } },
    options: [
        {
            name: 'condition',
            displayName: 'Condition',
            values: [
                { displayName: 'Field', name: 'field', type: 'string', default: '', placeholder: 'e.g. job_no' },
                {
                    displayName: 'Operator',
                    name: 'operator',
                    type: 'options',
                    default: '$eq',
                    options: [
                        { name: 'Equal (=)', value: '$eq' },
                        { name: 'Not Equal ($ne)', value: '$ne' },
                        { name: 'Greater Than ($gt)', value: '$gt' },
                        { name: 'Greater or Equal ($gte)', value: '$gte' },
                        { name: 'Less Than ($lt)', value: '$lt' },
                        { name: 'Less or Equal ($lte)', value: '$lte' },
                        { name: 'In ($in)', value: '$in' },
                        { name: 'Not In ($notin)', value: '$notin' },
                        { name: 'Range ($range)', value: '$range' },
                        { name: 'Like AND ($likeand)', value: '$likeand' },
                    ],
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    placeholder: 'e.g. 100 or 2023-12-31',
                    displayOptions: { show: { operator: ['$eq', '$ne', '$gt', '$gte', '$lt', '$lte'] } },
                },
                {
                    displayName: 'Values',
                    name: 'values',
                    type: 'fixedCollection',
                    typeOptions: { multipleValues: true },
                    default: {},
                    displayOptions: { show: { operator: ['$in'] } },
                    options: [
                        {
                            name: 'item',
                            displayName: 'Item',
                            values: [
                                { displayName: 'Value', name: 'v', type: 'string', default: '', placeholder: 'e.g. 100 or %Dark%' },
                            ],
                        },
                    ],
                },
                {
                    displayName: 'From',
                    name: 'from',
                    type: 'string',
                    default: '',
                    placeholder: 'e.g. 2023-12-01',
                    displayOptions: { show: { operator: ['$range'] } },
                },
                {
                    displayName: 'To',
                    name: 'to',
                    type: 'string',
                    default: '',
                    placeholder: 'e.g. 2023-12-31',
                    displayOptions: { show: { operator: ['$range'] } },
                },
            ],
        },
    ],
};

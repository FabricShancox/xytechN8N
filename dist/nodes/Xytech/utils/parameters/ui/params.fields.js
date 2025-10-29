"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSortParameter = createSortParameter;
exports.createQueryBuilder = createQueryBuilder;
exports.createResultColumnsStandardFields = createResultColumnsStandardFields;
exports.createFieldsToUpdateParameter = createFieldsToUpdateParameter;
/** Creates the Sort fixedCollection parameter. */
function createSortParameter(fieldOptions) {
    return {
        displayName: 'Sort',
        name: 'sort',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        options: [
            {
                name: 'by',
                displayName: 'By',
                values: [
                    {
                        displayName: 'Field',
                        name: 'field',
                        type: 'options',
                        options: fieldOptions(),
                        default: '',
                        description: 'Field to sort by (from JmJob schema)',
                    },
                    {
                        displayName: 'Direction',
                        name: 'direction',
                        type: 'options',
                        default: 'asc',
                        options: [
                            { name: 'Ascending', value: 'asc' },
                            { name: 'Descending', value: 'desc' },
                        ],
                    },
                ],
            },
        ],
    };
}
/** Creates the Query (Builder) fixedCollection parameter. */
function createQueryBuilder(fieldOptions) {
    return {
        displayName: 'Query (Builder)',
        name: 'listQueryBuilder',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        placeholder: 'Add Condition',
        options: [
            {
                name: 'condition',
                displayName: 'Condition',
                values: [
                    {
                        displayName: 'Field',
                        name: 'field',
                        type: 'options',
                        options: fieldOptions(),
                        default: '',
                        description: 'Pick a JmJob schema field',
                    },
                    {
                        displayName: 'Operator',
                        name: 'operator',
                        type: 'options',
                        default: '$eq',
                        options: [
                            { name: 'Equals', value: '$eq' },
                            { name: 'Not Equals', value: '$ne' },
                            { name: 'Greater Than', value: '$gt' },
                            { name: 'Greater Than Or Equal', value: '$gte' },
                            { name: 'Less Than', value: '$lt' },
                            { name: 'Less Than Or Equal', value: '$lte' },
                            { name: 'Like (contains)', value: '$like' },
                            { name: 'In (list)', value: '$in' },
                            { name: 'Not In (list)', value: '$notin' },
                            { name: 'Like AND (all terms)', value: '$likeand' },
                            { name: 'Range (from/to)', value: '$range' },
                        ],
                    },
                    // Single-value input (for: $eq, $ne, $gt, $gte, $lt, $lte, $like)
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                        description: 'Single value for most operators',
                        displayOptions: {
                            show: {
                                operator: ['$eq', '$ne', '$gt', '$gte', '$lt', '$lte', '$like'],
                            },
                        },
                    },
                    // Multi-value input (structured) for lists
                    {
                        displayName: 'Values (List)',
                        name: 'values',
                        type: 'fixedCollection',
                        typeOptions: { multipleValues: true },
                        default: {},
                        description: 'List of values (use for $in, $notin, $likeand)',
                        displayOptions: {
                            show: {
                                operator: ['$in', '$notin', '$likeand'],
                            },
                        },
                        options: [
                            {
                                name: 'item',
                                displayName: 'Item',
                                values: [
                                    {
                                        displayName: 'Value',
                                        name: 'v',
                                        type: 'string',
                                        default: '',
                                    },
                                ],
                            },
                        ],
                    },
                    // Range inputs (only for $range)
                    {
                        displayName: 'From',
                        name: 'from',
                        type: 'string',
                        default: '',
                        description: 'For $range: start value',
                        displayOptions: {
                            show: {
                                operator: ['$range'],
                            },
                        },
                    },
                    {
                        displayName: 'To',
                        name: 'to',
                        type: 'string',
                        default: '',
                        description: 'For $range: end value',
                        displayOptions: {
                            show: {
                                operator: ['$range'],
                            },
                        },
                    },
                ],
            },
        ],
    };
}
/** Creates the Result Columns (Standard Fields) multiOptions parameter. */
function createResultColumnsStandardFields(fieldOptions) {
    return {
        displayName: 'Result Columns (Standard Fields)',
        name: 'resultColumnsL',
        type: 'multiOptions',
        options: fieldOptions(),
        default: [],
        description: 'Fields from the JmJob schema to include.',
    };
}
/** Creates the Fields to Update fixedCollection parameter for PATCH/CREATE operations. */
function createFieldsToUpdateParameter(fieldOptions) {
    return {
        displayName: 'Fields to Update',
        name: 'fieldsToUpdate',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        placeholder: 'Add Field',
        options: [
            {
                name: 'field',
                displayName: 'Field',
                values: [
                    {
                        displayName: 'Field Name',
                        name: 'field',
                        type: 'options',
                        options: fieldOptions(),
                        default: '',
                        description: 'Select a JmJob field to update',
                    },
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                        description: 'New value for the field.',
                    },
                ],
            },
        ],
    };
}

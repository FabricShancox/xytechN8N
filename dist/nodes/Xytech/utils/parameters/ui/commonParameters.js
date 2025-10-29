"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patchCustomFieldsCollection = exports.createCustomFieldsCollection = exports.addCustomFieldsToggle = exports.saveArgumentParameter = exports.customQueryParamsParameter = exports.useCustomResultColumnsToggle = exports.useCustomQueryToggle = exports.listPageParameter = exports.listPageSizeParameter = exports.nullValueHandlingParameter = exports.alternateKeyHandlingParameter = exports.customHeadersParameter = void 0;
exports.createSortParameter = createSortParameter;
exports.createQueryBuilder = createQueryBuilder;
exports.createResultColumnsStandardFields = createResultColumnsStandardFields;
exports.createFieldsToUpdateParameter = createFieldsToUpdateParameter;
// --- Reusable Parameters: Headers and Query Params ---
/**
 * Custom Headers fixedCollection parameter.
 * Used in: getJob, getJobList, patchJob, deleteJob.
 */
exports.customHeadersParameter = {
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
};
/**
 * Sort fixedCollection parameter.
 * Used in: getJobList (and other list operations).
 * NOTE: The 'options' property requires jmJobFieldOptions, which must be imported
 * or passed in by the consuming file. For simplicity in the common file,
 * we will keep the structure and let the consuming file supply jmJobFieldOptions().
 */
function createSortParameter(jmJobFieldOptions) {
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
                        options: jmJobFieldOptions(), // Uses the function passed in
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
;
/**
 * Creates the Query (Builder) fixedCollection parameter.
 * Depends on a function (fieldOptions) that provides schema options.
 * This structure is used in getJobList.
 */
function createQueryBuilder(fieldOptions) {
    return {
        displayName: 'Query (Builder)',
        name: 'listQueryBuilder',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        placeholder: 'Add Condition',
        // NOTE: displayOptions must be applied in the operation file
        options: [
            {
                name: 'condition',
                displayName: 'Condition',
                values: [
                    {
                        displayName: 'Field',
                        name: 'field',
                        type: 'options',
                        options: fieldOptions(), // Uses the function passed in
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
                    // Multi-value input (structured)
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
/**
 * Creates the Result Columns (Standard Fields) multiOptions parameter.
 * Used in: getJob, getJobList.
 */
function createResultColumnsStandardFields(fieldOptions) {
    return {
        displayName: 'Result Columns (Standard Fields)',
        name: 'resultColumnsL',
        type: 'multiOptions',
        options: fieldOptions(), // Uses the function passed in
        default: [],
        description: 'Fields from the JmJob schema to include.',
        // NOTE: displayOptions must be applied in the operation file
    };
}
;
/**
 * Alternate Key Handling boolean parameter.
 * Used in: getJob, getJobList.
 */
exports.alternateKeyHandlingParameter = {
    displayName: 'Alternate Key Handling',
    name: 'alternatekeyhandling',
    type: 'boolean',
    default: false,
};
/**
 * Null Value Handling boolean parameter.
 * Used in: getJob, getJobList.
 */
exports.nullValueHandlingParameter = {
    displayName: 'Null Value Handling',
    name: 'nullvaluehandling',
    type: 'boolean',
    default: false,
};
/**
 * Page Size number parameter (used for list operations).
 * Name: 'listPageSize'
 */
exports.listPageSizeParameter = {
    displayName: 'Page Size',
    name: 'listPageSize',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 25,
    required: true,
    // NOTE: displayOptions must be applied in the operation file
};
/**
 * Page number parameter (used for list operations).
 * Name: 'listPage'
 */
exports.listPageParameter = {
    displayName: 'Page',
    name: 'listPage',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 1,
    required: true,
    // NOTE: displayOptions must be applied in the operation file
};
/**
 * Boolean toggle for enabling Custom Query JSON input.
 * Used in: getJobList (for query).
 */
exports.useCustomQueryToggle = {
    displayName: 'Use Custom Query',
    name: 'useCustomQuery',
    type: 'boolean',
    default: false,
    description: 'Enable to use a custom query instead of the query builder',
    // NOTE: displayOptions must be applied in the operation file
};
/**
 * Boolean toggle for enabling Custom Result Columns JSON input.
 * Used in: getJob, getJobList (for resultColumns).
 */
exports.useCustomResultColumnsToggle = {
    displayName: 'Use Custom Result Columns',
    name: 'useCustomResultColumns',
    type: 'boolean',
    default: false,
    description: 'Enable to provide custom resultColumns JSON instead of selecting fields',
    // NOTE: displayOptions must be applied in the operation file
};
/**
 * Creates the Fields to Update fixedCollection parameter for PATCH operations.
 * Depends on a function (fieldOptions) that provides schema options.
 */
function createFieldsToUpdateParameter(fieldOptions) {
    return {
        displayName: 'Fields to Update',
        name: 'fieldsToUpdate',
        type: 'fixedCollection',
        typeOptions: { multipleValues: true },
        default: {},
        placeholder: 'Add Field',
        // NOTE: displayOptions must be applied in the operation file
        options: [
            {
                name: 'field',
                displayName: 'Field',
                values: [
                    {
                        displayName: 'Field Name',
                        name: 'field',
                        type: 'options',
                        options: fieldOptions(), // Uses the function passed in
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
;
/**
 * Custom Query Params fixedCollection parameter.
 * Used in: getJob, getJobList, deleteJob.
 */
exports.customQueryParamsParameter = {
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
};
/**
 * SaveArgument JSON parameter.
 * Used in: getJob, getJobList, patchJob, deleteJob.
 */
exports.saveArgumentParameter = {
    displayName: 'SaveArgument (Header, JSON)',
    name: 'saveArgument',
    type: 'json',
    default: '{}',
};
// --- Reusable Parameters: Custom Fields for Create/Patch ---
/**
 * Boolean toggle for enabling custom fields (Create/Patch).
 * Name: 'addCustomFields' (from createJob.description.ts)
 */
exports.addCustomFieldsToggle = {
    displayName: 'Add Custom Fields',
    name: 'addCustomFields',
    type: 'boolean',
    default: false,
    description: 'Enable to add fields that are not present in the JmJob schema',
    // NOTE: displayOptions must be applied in the operation file
};
/**
 * Custom fields collection structure for Create/Patch.
 * Names: 'fieldId'/'name' and 'value' differ between create/patch; standardizing on 'fieldId' and 'value' for Create.
 */
exports.createCustomFieldsCollection = {
    displayName: 'Custom Fields',
    name: 'customFields',
    type: 'fixedCollection',
    typeOptions: { multipleValues: true },
    default: {},
    placeholder: 'Add Custom Field',
    description: 'Add arbitrary fields not defined in the JmJob schema',
    // NOTE: displayOptions must be applied in the operation file
    options: [
        {
            name: 'field',
            displayName: 'Field',
            values: [
                {
                    displayName: 'Field ID',
                    name: 'fieldId',
                    type: 'string',
                    default: '',
                    placeholder: 'custom_field_id',
                    description: 'Type the field name exactly as the API expects',
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    description: 'Value to set for the custom field',
                },
            ],
        },
    ],
};
/**
 * Custom fields collection structure for Patch.
 * This version uses 'name' for the field ID, as seen in patchJob.description.ts
 */
exports.patchCustomFieldsCollection = {
    displayName: 'Custom Fields',
    name: 'customFields',
    type: 'fixedCollection',
    typeOptions: { multipleValues: true },
    default: {},
    placeholder: 'Add Custom Field',
    // NOTE: displayOptions must be applied in the operation file
    options: [
        {
            name: 'field',
            displayName: 'Custom Field',
            values: [
                {
                    displayName: 'Name',
                    name: 'name',
                    type: 'string',
                    default: '',
                    placeholder: 'custom_field_id',
                },
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    description: 'New value for the custom field',
                },
            ],
        },
    ],
};

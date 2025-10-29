"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveArgumentParameter = exports.customQueryParamsParameter = exports.customHeadersParameter = void 0;
/** Custom Headers fixedCollection parameter. (unchanged) */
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
/** Custom Query Params fixedCollection parameter. (unchanged) */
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
 * SaveArgument UI — single fixedCollection with actions.
 * IMPORTANT: No displayOptions here, and none on child fields.
 */
exports.saveArgumentParameter = {
    displayName: 'Save Argument',
    name: 'saveArgument',
    type: 'fixedCollection',
    typeOptions: { multipleValues: false },
    noDataExpression: true,
    default: {},
    description: 'Sets the SaveArgument request header based on the selected action.',
    options: [
        {
            name: 'loadTemplate',
            displayName: 'Load Template',
            values: [
                {
                    displayName: 'Template No',
                    name: 'value',
                    type: 'string',
                    default: '',
                    placeholder: 'Template no (e.g. 1234)',
                },
                {
                    displayName: 'Load Child Templates',
                    name: 'loadChildTemplates',
                    type: 'boolean',
                    default: false,
                    description: 'When enabled, sends LoadChildTemplates="Y" (otherwise "N").',
                },
            ],
        },
        {
            name: 'loadServiceTemplate',
            displayName: 'Load Service Template(s)',
            values: [
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    placeholder: 'Comma-separated template nos (e.g. 10,11)',
                },
            ],
        },
        {
            name: 'actualizeSelected',
            displayName: 'Actualize Selected',
            values: [
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    placeholder: 'Comma-separated trx nos (e.g. 38521,38522)',
                },
                {
                    displayName: 'Update Phase',
                    name: 'updatePhase',
                    type: 'boolean',
                    default: true,
                    description: 'Also update the order phase when actualizing',
                },
            ],
        },
        {
            name: 'actualizeAll',
            displayName: 'Actualize All',
            values: [
                {
                    displayName: 'Update Phase',
                    name: 'updatePhase',
                    type: 'boolean',
                    default: true,
                    description: 'Also update the order phase when actualizing',
                },
            ],
        },
        {
            name: 'post',
            displayName: 'Post Time Card Batch',
            values: [],
        },
        {
            name: 'groupCode',
            displayName: 'Set Resource Group Code',
            values: [
                {
                    displayName: 'Value',
                    name: 'value',
                    type: 'string',
                    default: '',
                    placeholder: 'Group code (e.g. VIDEO)',
                },
            ],
        },
    ],
};

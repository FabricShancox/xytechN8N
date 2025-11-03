"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysUserGetDescription = void 0;
// SysUser schema-backed field options (for the Builder list)
const SysUser_fields_1 = require("../../schemas/SysUser.fields");
// Reusable UI fragments
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable “standard fields” builder using the SysUser schema
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(SysUser_fields_1.sysUserFieldOptions);
exports.sysUserGetDescription = [
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        required: true,
        default: '',
        description: 'The list_id key for the User to retrieve (max 10 characters).',
        placeholder: '',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
    },
    // 👇 Top-level resultColumns UI (same pattern as Work Order)
    // Use Custom Result Columns toggle
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
    },
    // Builder: pick fields from SysUser schema
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the SysUser schema to include under "sys_user".',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['getSysUser'],
                useCustomResultColumns: [false],
            },
        },
    },
    // Custom JSON resultColumns
    {
        ...resultColumns_description_1.resultColumnsCustomField,
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['getSysUser'],
                useCustomResultColumns: [true],
            },
        },
    },
    // Collapsed optional parameters
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['getSysUser'] } },
        options: [
            // Fetch toggles
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // Request-level options
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

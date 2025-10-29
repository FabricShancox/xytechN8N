"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workOrderGetDescription = void 0;
const JmWorkOrder_fields_1 = require("../../schemas/JmWorkOrder.fields");
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
// ⬅️ Import from modular files
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Instantiate reusable fields using the Work Order schema options
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
exports.workOrderGetDescription = [
    {
        displayName: 'Work Order No Seq',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        description: 'The wo_no_seq key for the Work Order to retrieve',
        displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
    },
    // 👇 Top-level resultColumns UI 
    // Use Custom Result Columns Toggle (Imported)
    {
        ...params_ui_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
    },
    // Result Columns Standard Fields (Imported and configured)
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the JmWorkOrder schema to include under "jm_work_order".',
        displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'], useCustomResultColumns: [false] } },
    },
    // Result Columns Custom Field (Existing utility file import)
    { ...resultColumns_description_1.resultColumnsCustomField, displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'], useCustomResultColumns: [true] } } },
    // Collapsed optional parameters — fully using imported fragments
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['workOrder'], operation: ['getWorkOrder'] } },
        options: [
            // Imported fetch options
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // Imported common options
            params_headers_1.saveArgumentParameter,
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workOrderPatchDescription = void 0;
const JmWorkOrder_fields_1 = require("../../schemas/JmWorkOrder.fields");
// ⬅️ Import from modular files
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// 1. Instantiate the reusable schema-backed fields parameter
const fieldsToUpdateParameter = (0, params_fields_1.createFieldsToUpdateParameter)(JmWorkOrder_fields_1.jmWorkOrderFieldOptions);
// NOTE: patchWorkOrder uses 'useCustomFields' as the toggle name, 
// and custom fields use 'name' for the key, so we align with the patch utilities.
exports.workOrderPatchDescription = [
    // Identify the record to patch
    {
        displayName: 'Work Order No Seq',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        description: 'The wo_no_seq of the Work Order to patch',
        displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
    },
    // Fields to update (Imported)
    {
        ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
    },
    // Toggle to allow arbitrary custom fields (Imported)
    {
        ...params_ui_1.addCustomFieldsToggle,
        name: 'useCustomFields', // Retain 'useCustomFields' name for consistency with Job Patch
        description: 'Enable to add fields that are not present in the JmWorkOrder schema',
        displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
    },
    // Custom Fields Collection (Imported)
    {
        ...params_ui_1.patchCustomFieldsCollection,
        displayOptions: {
            show: { resource: ['workOrder'], operation: ['patchWorkOrder'], useCustomFields: [true] },
        },
    },
    // Optional parameters / headers (using imported fragments)
    {
        displayName: 'Parameters',
        name: 'patchParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['workOrder'], operation: ['patchWorkOrder'] } },
        options: [
            // Imported common options
            params_headers_1.customHeadersParameter,
            params_headers_1.saveArgumentParameter,
        ],
    },
];

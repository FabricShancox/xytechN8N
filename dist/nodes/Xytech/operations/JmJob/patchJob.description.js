"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsPatchJobDescription = void 0;
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
const commonParameters_1 = require("../../utils/parameters/ui/commonParameters");
// Instantiate reusable fields using the schema options
const fieldsToUpdateParameter = (0, commonParameters_1.createFieldsToUpdateParameter)(JmJob_fields_1.jmJobFieldOptions);
exports.jobsPatchJobDescription = [
    // Identify the record to patch
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'number',
        required: true,
        default: 0,
        description: 'The job_no of the job to patch',
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
    },
    // Fields to update (Imported and configured)
    {
        ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
    },
    // Toggle to allow arbitrary custom fields (Imported)
    {
        ...commonParameters_1.addCustomFieldsToggle,
        name: 'useCustomFields', // Retain original name 'useCustomFields' for logic
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
    },
    // Custom Fields Collection (Imported)
    {
        ...commonParameters_1.patchCustomFieldsCollection,
        displayOptions: {
            show: { resource: ['jobs'], operation: ['patchJob'], useCustomFields: [true] },
        },
    },
    // Optional parameters / headers (using imported fragments)
    {
        displayName: 'Parameters',
        name: 'patchParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['patchJob'] } },
        options: [
            // Imported common options
            commonParameters_1.customHeadersParameter,
            commonParameters_1.saveArgumentParameter,
        ],
    },
];

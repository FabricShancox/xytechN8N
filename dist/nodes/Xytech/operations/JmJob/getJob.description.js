"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsGetJobDescription = void 0;
const resultColumns_description_1 = require("../../utils/parameters/ui/resultColumns.description");
const JmJob_fields_1 = require("../../schemas/JmJob.fields");
const commonParameters_1 = require("../../utils/parameters/ui/commonParameters");
// Instantiate reusable fields using the schema options
const resultColumnsStandardFieldsParameter = (0, commonParameters_1.createResultColumnsStandardFields)(JmJob_fields_1.jmJobFieldOptions);
exports.jobsGetJobDescription = [
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no key for the job to retrieve',
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    },
    // 👇 Top-level resultColumns UI
    // Use Custom Result Columns Toggle (Imported)
    {
        ...commonParameters_1.useCustomResultColumnsToggle,
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
    },
    // Result Columns Standard Fields (Imported and configured)
    {
        ...resultColumnsStandardFieldsParameter,
        description: 'Fields from the JmJob schema to include under "jm_job".', // Overriding description for context
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], useCustomResultColumns: [false] } },
    },
    // Result Columns Custom Field (Existing utility file import)
    { ...resultColumns_description_1.resultColumnsCustomField, displayOptions: { show: { resource: ['jobs'], operation: ['getJob'], useCustomResultColumns: [true] } } },
    // Collapsed optional parameters — using imported fragments
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jobs'], operation: ['getJob'] } },
        options: [
            // Imported fetch options
            commonParameters_1.alternateKeyHandlingParameter,
            commonParameters_1.nullValueHandlingParameter,
            // Imported common options
            commonParameters_1.saveArgumentParameter,
            commonParameters_1.customQueryParamsParameter,
            commonParameters_1.customHeadersParameter,
        ],
    },
];

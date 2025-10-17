"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resultColumnsCustomField = exports.resultColumnsBuilderFields = exports.resultColumnsModeField = void 0;
/**
 * Shared UI fragments for resultColumns.
 * These are UI-only; logic lives in utils/parameters/resultColumns.ts
 */
// Mode selector (Builder vs Custom JSON)
exports.resultColumnsModeField = {
    displayName: 'Result Columns Mode',
    name: 'resultColumnsMode',
    type: 'options',
    default: 'builder',
    options: [
        { name: 'Select Columns (Builder)', value: 'builder' },
        { name: 'Custom JSON', value: 'custom' },
    ],
};
// Builder: top-level columns for records (jm_job)
// (Sub-table columns are optional and can be added later if you want.)
exports.resultColumnsBuilderFields = {
    displayName: 'Top-Level Columns (jm_job)',
    name: 'resultColumnsL',
    type: 'multiOptions',
    default: [],
    options: [
        { name: 'job_no', value: 'job_no' },
        { name: 'job_desc', value: 'job_desc' },
        { name: 'cust_id', value: 'cust_id' },
        { name: 'job_type_no', value: 'job_type_no' },
        { name: 'status_code', value: 'status_code' },
    ],
    // NOTE: Do not put resource/operation displayOptions here;
    // apply them where you import/spread these fields.
    displayOptions: { show: { resultColumnsMode: ['builder'] } },
};
// Custom JSON mode
exports.resultColumnsCustomField = {
    displayName: 'Result Columns (Custom JSON)',
    name: 'resultColumnsCustom',
    type: 'json',
    default: '{}',
    description: 'Example: {"jm_job":["job_no","job_desc"]}',
    displayOptions: { show: { resultColumnsMode: ['custom'] } },
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schRosterTimeOffCreateDescription = void 0;
// Schema-backed field options for SchRosterTimeOff
const SchRosterTimeOff_fields_1 = require("../../schemas/SchRosterTimeOff.fields");
// Reuse shared UI builders
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
// Optional: request-level headers (if needed)
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
/** Helper to clone/retitle the fixedCollection for nested record use */
function cloneForRecord(param, name, displayName) {
    const p = { ...param };
    const optionsArray = p.options;
    p.name = name;
    p.displayName = displayName;
    p.placeholder = 'Add Field…';
    if (optionsArray && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add Field…';
        p.options[0] = first;
    }
    return p;
}
// Create reusable “Additional Fields” parameter for each roster
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(SchRosterTimeOff_fields_1.schRosterTimeOffFieldOptions);
const recordAdditionalFields = cloneForRecord(baseAdditionalFields, 'recordAdditionalFields', 'Additional Fields');
exports.schRosterTimeOffCreateDescription = [
    // --- Multi-record Rosters ---
    {
        displayName: 'Rosters',
        name: 'rosters',
        type: 'fixedCollection',
        description: 'Add one or more roster entries',
        typeOptions: {
            multipleValues: true,
            sortable: true,
            multipleValueButtonText: 'Add Roster',
            itemLabel: '={{$value.resource_code || "Roster"}}',
        },
        default: {},
        options: [
            {
                name: 'roster',
                displayName: 'Roster',
                values: [
                    // ✅ Required
                    {
                        displayName: 'Off Type ID',
                        name: 'time_off_type_no',
                        type: 'string',
                        required: true,
                        default: '',
                        placeholder: '',
                        description: 'Required',
                    },
                    {
                        displayName: 'Resource Code',
                        name: 'resource_code',
                        type: 'string',
                        required: true,
                        default: '',
                        placeholder: '',
                        description: 'Required',
                    },
                    // 🟡 Optional
                    {
                        displayName: 'Group Code',
                        name: 'group_code',
                        type: 'string',
                        default: '',
                        placeholder: 'Optional group code)',
                        description: 'Optional. Included only if provided.',
                    },
                    // ✅ Required
                    {
                        displayName: 'Start Time',
                        name: 'trx_begin_dt',
                        type: 'dateTime',
                        required: true,
                        default: '',
                        description: 'Required',
                    },
                    // ✅ Required
                    {
                        displayName: 'End Time',
                        name: 'trx_end_dt',
                        type: 'dateTime',
                        required: true,
                        default: '',
                        description: 'Required',
                    },
                    // Schema-backed extras (optional)
                    { ...recordAdditionalFields },
                    // Custom fields (optional)
                    {
                        ...params_ui_1.addCustomFieldsToggle,
                        name: 'recordAddCustomFields',
                        displayName: 'Add Custom Fields',
                        description: 'Add fields not present in the SchRosterTimeOff schema.',
                    },
                    {
                        ...params_ui_1.createCustomFieldsCollection,
                        name: 'recordCustomFields',
                        displayName: 'Custom Fields',
                        displayOptions: { show: { recordAddCustomFields: [true] } },
                    },
                ],
            },
        ],
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['createSchRosterTimeOff'] },
        },
    },
    // --- Optional request-level headers ---
    {
        ...params_headers_1.customHeadersParameter,
        displayOptions: {
            show: { resource: ['schRosterTimeOff'], operation: ['createSchRosterTimeOff'] },
        },
    },
];

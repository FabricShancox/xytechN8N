// src/nodes/Xytech/operations/SysContactFacade/createSysContactIndividual.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Reuse the same UI helpers you used in createJob
import {
    addCustomFieldsToggle,
    createCustomFieldsCollection,
    createFieldsToUpdateParameter,
} from '../../utils/parameters/ui/commonParameters';

// Use the SysContact schema options (sys_phone_list) to populate the individual-level Additional Fields
import { sysContactFieldOptions } from '../../schemas/SysContactFacade.fields';

/**
 * Helper to safely clone and tweak a fixedCollection for the "create" context,
 * matching the pattern in your createJob description.
 */
function cloneAndModifyFixedCollection(param: INodeProperties): INodeProperties {
    const p = { ...param } as INodeProperties;
    const optionsArray = p.options as INodePropertyCollection[] | undefined;

    p.displayName = 'Additional Fields';
    p.name = 'additionalFields';
    p.placeholder = 'Add New Field…';

    if (optionsArray && Array.isArray(optionsArray) && optionsArray.length > 0) {
        const first = { ...optionsArray[0] } as INodePropertyCollection;
        first.displayName = 'Add New Field…';
        (p as any).options = [first, ...optionsArray.slice(1)];
    }

    return p;
}

// 1) Build a reusable "Additional Fields" param from the schema options
const additionalFieldsBase = createFieldsToUpdateParameter(sysContactFieldOptions);

// 2) Modify it for the create context (same as in createJob)
const additionalFieldsParam = cloneAndModifyFixedCollection(additionalFieldsBase);

export const sysContactCreateIndividualDescription: INodeProperties[] = [
    // Hidden operation key (bind to resource/op)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'hidden',
        default: 'createContactIndividual',
        displayOptions: { show: { resource: ['sysContactFacade'] } },
    },

    // ── Core Individual Fields ──────────────────────────────────────────────────────
    {
        displayName: 'First Name',
        name: 'first_name',
        type: 'string',
        required: true,
        default: '',
        description: 'First Name of the individual to create.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },
    {
        displayName: 'Last Name',
        name: 'last_name',
        type: 'string',
        required: true,
        default: '',
        description: 'First Name of the individual to create.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },
    {
        displayName: 'List ID',
        name: 'list_id',
        type: 'string',
        default: '',
        placeholder: 'Optional: leave blank to auto-assign',
        description: 'If empty, the request sends list_id="-1".',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },

    // ── Profile Toggles ─────────────────────────────────────────────────────────
    {
        displayName: 'Create User Profile',
        name: 'createUserProfile',
        type: 'boolean',
        default: false,
        description: 'Sets include_user="Y" and shows the User Profile section.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },

    // ── User Profile (visible when toggle ON) ───────────────────────────────
    {
        displayName: 'User ID',
        name: 'user_id', // kept as root-level for compatibility with your current execute
        type: 'string',
        default: '',
        description: 'User ID of the invdividual.',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactIndividual'],
                createUserProfile: [true],
            },
        },
    },
    {
        displayName: 'Additional User Fields',
        name: 'userAdditionalFields',
        type: 'fixedCollection',
        placeholder: 'Add User Field',
        default: {},
        typeOptions: { multipleValues: true },
        options: [
            {
                name: 'field',
                displayName: 'Add New Field…',
                typeOptions: { multipleValues: true },
                values: [
                    {
                        displayName: 'Name',
                        name: 'name',
                        type: 'string',
                        default: '',
                        placeholder: '',
                    },
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                        placeholder: '',
                    },
                ],
            },
        ],
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactIndividual'],
                createUserProfile: [true],
            },
        },
    },

    // ── Employee Toggle ───────────────────────────────────────────────────────────
    {
        displayName: 'Create Employee Profile',
        name: 'createEmployeeProfile',
        type: 'boolean',
        default: false,
        description: 'Sets include_employee="Y" and shows the Employee Profile section.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },

    // ── Employee Profile (visible when toggle ON) ─────────────────────────────────
    // Use a nested group-like naming so the execute can read employeeProfile.* cleanly

    {
        displayName: 'Additional Employee Fields',
        name: 'employeeAdditionalFields',
        type: 'fixedCollection',
        placeholder: 'Add Employee Field',
        default: {},
        typeOptions: { multipleValues: true },
        options: [
            {
                name: 'field',
                displayName: 'Add New Field…',
                typeOptions: { multipleValues: true },
                values: [
                    {
                        displayName: 'Name',
                        name: 'name',
                        type: 'string',
                        default: '',
                        placeholder: 'e.g. payment_method',
                    },
                    {
                        displayName: 'Value',
                        name: 'value',
                        type: 'string',
                        default: '',
                        placeholder: 'e.g. ACH',
                    },
                ],
            },
        ],
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactIndividual'],
                createEmployeeProfile: [true],
            },
        },
    },

    // ── Individual-level Additional Fields (schema-driven like createJob) ──────────
    {
        ...additionalFieldsParam,
        displayName: 'Additional Contact Fields…',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },

    // ── Custom Fields Toggle and Collection (same pattern as createJob) ─────────
    {
        ...addCustomFieldsToggle,
        displayName: 'Add Custom Contact Fields…',
        description: 'Enable to add fields not present in the SysContact schema.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },
    {
        ...createCustomFieldsCollection,
        displayName: 'Custom Contact Fields',
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['createContactIndividual'],
                addCustomFields: [true],
            },
        },
    },

    // ── Optional API Params (Headers, SaveArgument, etc.) ──────────────────────
    {
        displayName: 'Create Parameters',
        name: 'createParameters',
        type: 'collection',
        placeholder: 'Add Parameter',
        default: {},
        options: [
            {
                displayName: 'Custom Headers',
                name: 'customHeaders',
                type: 'fixedCollection',
                default: {},
                typeOptions: { multipleValues: true },
                options: [
                    {
                        name: 'header',
                        displayName: 'Header',
                        values: [
                            { displayName: 'Key', name: 'key', type: 'string', default: '' },
                            { displayName: 'Value', name: 'val', type: 'string', default: '' },
                        ],
                    },
                ],
            },
            {
                displayName: 'SaveArgument',
                name: 'saveArgument',
                type: 'json',
                default: '',
                description: 'Optional SaveArgument header for Xytech requests.',
            },
        ],
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactIndividual'] } },
    },
];
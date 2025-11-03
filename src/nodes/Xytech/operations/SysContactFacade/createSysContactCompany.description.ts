// src/nodes/Xytech/operations/SysContactFacade/createSysContactCompany.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Reuse the same UI helpers you used in createJob
import {
  addCustomFieldsToggle,
  createCustomFieldsCollection,
  createFieldsToUpdateParameter,
} from '../../utils/parameters/ui/commonParameters';

// Use the SysContact schema options (sys_phone_list) to populate the company-level Additional Fields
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

export const sysContactCreateCompanyDescription: INodeProperties[] = [
  // Hidden operation key (bind to resource/op)
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'hidden',
    default: 'createContactCompany',
    displayOptions: { show: { resource: ['sysContactFacade'] } },
  },

  // ── Core Company Fields ──────────────────────────────────────────────────────
  {
    displayName: 'Company Name',
    name: 'company_name',
    type: 'string',
    required: true,
    default: '',
    description: 'Name of the company to create.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },
  {
    displayName: 'List ID',
    name: 'list_id',
    type: 'string',
    default: '',
    placeholder: 'Optional: leave blank to auto-assign',
    description: 'If empty, the request sends list_id="-1".',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },

  // ── Profile Toggles ─────────────────────────────────────────────────────────
  {
    displayName: 'Create Customer Profile',
    name: 'createCustomerProfile',
    type: 'boolean',
    default: false,
    description: 'Sets include_customer="Y" and shows the Customer Profile section.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },

  // ── Customer Profile (visible when toggle ON) ───────────────────────────────
  {
    displayName: 'Customer Term No',
    name: 'term_no', // kept as root-level for compatibility with your current execute
    type: 'number',
    required: true,
    default: 1,
    description: 'Payment terms number (e.g. 33).',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['createContactCompany'],
        createCustomerProfile: [true],
      },
    },
  },
  {
    displayName: 'Additional Customer Fields',
    name: 'customerAdditionalFields',
    type: 'fixedCollection',
    placeholder: 'Add Customer Field',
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
            placeholder: 'e.g. credit_limit',
          },
          {
            displayName: 'Value',
            name: 'value',
            type: 'string',
            default: '',
            placeholder: 'e.g. 50000',
          },
        ],
      },
    ],
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['createContactCompany'],
        createCustomerProfile: [true],
      },
    },
  },

  // ── Vendor Toggle ───────────────────────────────────────────────────────────
  {
    displayName: 'Create Vendor Profile',
    name: 'createVendorProfile',
    type: 'boolean',
    default: false,
    description: 'Sets include_vendor="Y" and shows the Vendor Profile section.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },

  // ── Vendor Profile (visible when toggle ON) ─────────────────────────────────
  // Use a nested group-like naming so the execute can read vendorProfile.* cleanly
  {
    displayName: 'Vendor Payment Terms No',
    name: 'vendorProfile.term_no',
    type: 'number',
    required: true,
    default: 1,
    description: 'Payment terms number for vendor (e.g. 30).',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['createContactCompany'],
        createVendorProfile: [true],
      },
    },
  },
  {
    displayName: 'AP Account No',
    name: 'vendorProfile.ap_account_no',
    type: 'number',
    required: true,
    default: 1,
    description: 'Accounts Payable account number.',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['createContactCompany'],
        createVendorProfile: [true],
      },
    },
  },
  {
    displayName: 'Additional Vendor Fields',
    name: 'vendorAdditionalFields',
    type: 'fixedCollection',
    placeholder: 'Add Vendor Field',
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
        operation: ['createContactCompany'],
        createVendorProfile: [true],
      },
    },
  },

  // ── Company-level Additional Fields (schema-driven like createJob) ──────────
  {
    ...additionalFieldsParam,
    displayName: 'Additional Contact Fields…',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },

  // ── Custom Fields Toggle and Collection (same pattern as createJob) ─────────
  {
    ...addCustomFieldsToggle,
    displayName: 'Add Custom Contact Fields…',
    description: 'Enable to add fields not present in the SysContact schema.',
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },
  {
    ...createCustomFieldsCollection,
    displayName: 'Custom Contact Fields',
    displayOptions: {
      show: {
        resource: ['sysContactFacade'],
        operation: ['createContactCompany'],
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
    displayOptions: { show: { resource: ['sysContactFacade'], operation: ['createContactCompany'] } },
  },
];
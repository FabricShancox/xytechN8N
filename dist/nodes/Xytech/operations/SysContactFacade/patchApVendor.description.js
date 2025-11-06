"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apVendorPatchDescription = void 0;
// ✅ Use the FieldOptionsFn (function), not the array
const ApVendor_fields_1 = require("../../schemas/ApVendor.fields");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
const params_ui_1 = require("../../utils/parameters/ui/params.ui");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
function cloneAndModifyFixedCollection(param) {
    const p = { ...param };
    const optionsArray = p.options;
    p.displayName = 'Fields to Update';
    p.name = 'additionalFields';
    p.placeholder = 'Add Field…';
    if (optionsArray && optionsArray.length > 0) {
        const first = { ...optionsArray[0] };
        first.displayName = 'Add Field…';
        p.options[0] = first;
    }
    return p;
}
// ✅ Pass a FieldOptionsFn
const baseAdditionalFields = (0, params_fields_1.createFieldsToUpdateParameter)(ApVendor_fields_1.apVendorFieldOptionsFn);
const fieldsToUpdateParameter = cloneAndModifyFixedCollection(baseAdditionalFields);
exports.apVendorPatchDescription = [
    {
        displayName: 'Vendor ID',
        name: 'vend_id',
        type: 'string',
        required: true,
        default: '',
        placeholder: '',
        description: 'Unique vendor id for the vendor.',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
    },
    { ...fieldsToUpdateParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
    },
    { ...params_ui_1.addCustomFieldsToggle,
        description: 'Enable to add fields that are not present in the ApVendor schema',
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
    },
    { ...params_ui_1.createCustomFieldsCollection,
        displayOptions: {
            show: {
                resource: ['sysContactFacade'],
                operation: ['patchApVendor'],
                addCustomFields: [true],
            },
        },
    },
    { ...params_headers_1.customHeadersParameter,
        displayOptions: { show: { resource: ['sysContactFacade'], operation: ['patchApVendor'] } },
    },
];

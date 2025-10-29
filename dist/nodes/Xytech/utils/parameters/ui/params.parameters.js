"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listPageParameter = exports.listPageSizeParameter = exports.nullValueHandlingParameter = exports.alternateKeyHandlingParameter = void 0;
/** Alternate Key Handling boolean parameter. */
exports.alternateKeyHandlingParameter = {
    displayName: 'Alternate Key Handling',
    name: 'alternatekeyhandling',
    type: 'boolean',
    default: false,
};
/** Null Value Handling boolean parameter. */
exports.nullValueHandlingParameter = {
    displayName: 'Null Value Handling',
    name: 'nullvaluehandling',
    type: 'boolean',
    default: false,
};
/** Page Size number parameter (used for list operations). */
exports.listPageSizeParameter = {
    displayName: 'Page Size',
    name: 'listPageSize',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 25,
    required: true,
};
/** Page number parameter (used for list operations). */
exports.listPageParameter = {
    displayName: 'Page',
    name: 'listPage',
    type: 'number',
    typeOptions: { minValue: 1 },
    default: 1,
    required: true,
};

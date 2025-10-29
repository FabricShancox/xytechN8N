"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourceDeleteDescription = void 0;
exports.schResourceDeleteDescription = [
    {
        displayName: 'Resource Code',
        name: 'resource_code',
        type: 'string',
        required: true,
        default: '',
        description: 'The resource_code of the Scheduling Resource to delete',
        displayOptions: { show: { resource: ['schResource'], operation: ['deleteSchResource'] } },
    }
];

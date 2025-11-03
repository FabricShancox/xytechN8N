"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schGroupDeleteDescription = void 0;
exports.schGroupDeleteDescription = [
    {
        displayName: 'Group Code',
        name: 'group_code',
        type: 'string',
        required: true,
        default: '',
        description: 'The group_code of the Scheduling Group to delete',
        displayOptions: { show: { resource: ['schGroup'], operation: ['deleteSchGroup'] } },
    }
];

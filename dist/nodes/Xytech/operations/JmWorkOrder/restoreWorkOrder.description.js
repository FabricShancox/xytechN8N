"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.workOrderRestoreDescription = void 0;
exports.workOrderRestoreDescription = [
    {
        displayName: 'Work Order No',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        description: 'The wo_no_seq of the work order to restore (e.g., 1139864-1)',
        displayOptions: { show: { resource: ['workOrder'], operation: ['restoreWorkOrder'] } },
    }
];

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jobsDeleteJobDescription = void 0;
exports.jobsDeleteJobDescription = [
    {
        displayName: 'Job Number',
        name: 'job_no',
        type: 'string',
        required: true,
        default: '',
        description: 'The job_no of the job to delete',
        displayOptions: { show: { resource: ['jobs'], operation: ['deleteJob'] } },
    }
];

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.properties = void 0;
const getJob_description_1 = require("./operations/jobs/getJob.description");
const getJobList_description_1 = require("./operations/jobs/getJobList.description");
const createJob_description_1 = require("./operations/jobs/createJob.description");
const patchJob_description_1 = require("./operations/jobs/patchJob.description");
const deleteJob_description_1 = require("./operations/jobs/deleteJob.description");
// import { jobsPutJobDescription } from './operations/jobs/putJob.description';
exports.properties = [
    // Resource
    {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        options: [{ name: 'Jobs', value: 'jobs' }],
        default: 'jobs',
    },
    // Operation
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Get Job', value: 'getJob' },
            { name: 'Get Job List', value: 'getJobList' },
            { name: 'Create Job', value: 'createJob' },
            { name: 'Patch Job', value: 'patchJob' },
            { name: 'Delete Job', value: 'deleteJob' },
            //  { name: 'Put Job', value: 'putJob' },
        ],
        default: 'getJob',
        displayOptions: { show: { resource: ['jobs'] } },
    },
    // Spread in operation-specific parameters
    ...getJob_description_1.jobsGetJobDescription,
    ...getJobList_description_1.jobsGetJobListDescription,
    ...createJob_description_1.jobsCreateJobDescription,
    ...patchJob_description_1.jobsPatchJobDescription,
    ...deleteJob_description_1.jobsDeleteJobDescription,
    // ...jobsPutJobDescription
];

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.properties = void 0;
// --- JmJob IMPORTS ---
const getJob_description_1 = require("./operations/JmJob/getJob.description");
const getJobList_description_1 = require("./operations/JmJob/getJobList.description");
const createJob_description_1 = require("./operations/JmJob/createJob.description");
const patchJob_description_1 = require("./operations/JmJob/patchJob.description");
const deleteJob_description_1 = require("./operations/JmJob/deleteJob.description");
// --- JmWorkOrder IMPORTS ---
const getWorkOrder_description_1 = require("./operations/JmWorkOrder/getWorkOrder.description");
const getWorkOrderList_description_1 = require("./operations/JmWorkOrder/getWorkOrderList.description");
const createWorkOrder_description_1 = require("./operations/JmWorkOrder/createWorkOrder.description");
const patchWorkOrder_description_1 = require("./operations/JmWorkOrder/patchWorkOrder.description");
const deleteWorkOrder_description_1 = require("./operations/JmWorkOrder/deleteWorkOrder.description");
const restoreWorkOrder_description_1 = require("./operations/JmWorkOrder/restoreWorkOrder.description");
// --- SchResource IMPORTS ---
const createSchResource_description_1 = require("./operations/SchResource/createSchResource.description");
const getSchResource_description_1 = require("./operations/SchResource/getSchResource.description");
const getSchResourceList_description_1 = require("./operations/SchResource/getSchResourceList.description");
const patchSchResource_description_1 = require("./operations/SchResource/patchSchResource.description");
const deleteSchResource_description_1 = require("./operations/SchResource/deleteSchResource.description");
// ------------------- MAIN EXPORT -------------------
exports.properties = [
    // 1️⃣ Resource Selector
    {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        options: [
            { name: 'Jobs', value: 'jobs' },
            { name: 'Work Order', value: 'workOrder' },
            { name: 'Scheduling Resource', value: 'schResource' }, // ✅ added this resource
        ],
        default: 'jobs',
    },
    // 2️⃣ Operations for Jobs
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
        ],
        default: 'getJob',
        displayOptions: { show: { resource: ['jobs'] } },
    },
    // 3️⃣ Operations for Work Orders
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create Work Order', value: 'createWorkOrder' },
            { name: 'Get Work Order', value: 'getWorkOrder' },
            { name: 'Get Work Order List', value: 'getWorkOrderList' },
            { name: 'Patch Work Order', value: 'patchWorkOrder' },
            { name: 'Delete Work Order', value: 'deleteWorkOrder' },
            { name: 'Restore Work Order', value: 'restoreWorkOrder' },
        ],
        default: 'createWorkOrder',
        displayOptions: { show: { resource: ['workOrder'] } },
    },
    // 4️⃣ Operations for Scheduling Resources
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create Scheduling Resource', value: 'createSchResource' },
            { name: 'Get Scheduling Resource', value: 'getSchResource' },
            { name: 'Get Scheduling Resource List', value: 'getSchResourceList' },
            { name: 'Patch Scheduling Resource', value: 'patchSchResource' },
            { name: 'Delete Scheduling Resource', value: 'deleteSchResource' },
        ],
        default: 'createSchResource',
        displayOptions: { show: { resource: ['schResource'] } },
    },
    // 4. Spread in operation-specific parameters (Updated)
    // Jobs Parameters
    ...getJob_description_1.jobsGetJobDescription,
    ...getJobList_description_1.jobsGetJobListDescription,
    ...createJob_description_1.jobsCreateJobDescription,
    ...patchJob_description_1.jobsPatchJobDescription,
    ...deleteJob_description_1.jobsDeleteJobDescription,
    // ...jobsPutJobDescription
    // 🆕 Work Order Parameters
    ...getWorkOrder_description_1.workOrderGetDescription,
    ...getWorkOrderList_description_1.workOrderGetListDescription,
    ...createWorkOrder_description_1.workOrderCreateDescription,
    ...patchWorkOrder_description_1.workOrderPatchDescription,
    ...deleteWorkOrder_description_1.workOrderDeleteDescription,
    ...restoreWorkOrder_description_1.workOrderRestoreDescription,
    // 🆕 Work Order Parameters
    ...getSchResource_description_1.schResourceGetDescription,
    ...getSchResourceList_description_1.schResourceGetListDescription,
    ...createSchResource_description_1.schResourceCreateDescription,
    ...patchSchResource_description_1.schResourcePatchDescription,
    ...deleteSchResource_description_1.schResourceDeleteDescription,
];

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
// --- SchGroup IMPORTS ---
const createSchGroup_description_1 = require("./operations/SchGroup/createSchGroup.description");
const getSchGroup_description_1 = require("./operations/SchGroup/getSchGroup.description");
const getSchGroupList_description_1 = require("./operations/SchGroup/getSchGroupList.description");
const patchSchGroup_description_1 = require("./operations/SchGroup/patchSchGroup.description");
const deleteSchGroup_description_1 = require("./operations/SchGroup/deleteSchGroup.description");
// --- JmWoTransaction IMPORTS ---
const createJmWoTransaction_description_1 = require("./operations/JmWoTransaction/createJmWoTransaction.description");
const getJmWoTransaction_description_1 = require("./operations/JmWoTransaction/getJmWoTransaction.description");
const getJmWoTransactionList_description_1 = require("./operations/JmWoTransaction/getJmWoTransactionList.description");
const patchJmWoTransaction_description_1 = require("./operations/JmWoTransaction/patchJmWoTransaction.description");
const deleteJmWoTransaction_description_1 = require("./operations/JmWoTransaction/deleteJmWoTransaction.description");
// --- SysContactFacade IMPORTS ---
const createSysContactCompany_description_1 = require("./operations/SysContactFacade/createSysContactCompany.description");
const createSysContactIndividual_description_1 = require("./operations/SysContactFacade/createSysContactIndividual.description");
const getSysAddress_description_1 = require("./operations/SysContactFacade/getSysAddress.description");
const getSysUser_description_1 = require("./operations/SysContactFacade/getSysUser.description");
const getTcEmployee_description_1 = require("./operations/SysContactFacade/getTcEmployee.description");
const patchTcEmployee_description_1 = require("./operations/SysContactFacade/patchTcEmployee.description");
const getApVendor_description_1 = require("./operations/SysContactFacade/getApVendor.description");
const patchApVendor_description_1 = require("./operations/SysContactFacade/patchApVendor.description");
const getSysAddressList_description_1 = require("./operations/SysContactFacade/getSysAddressList.description");
const patchSysUser_description_1 = require("./operations/SysContactFacade/patchSysUser.description");
const patchSysAddress_description_1 = require("./operations/SysContactFacade/patchSysAddress.description");
// --- SchRosterTimeOff IMPORTS ---
const createSchRoster_description_1 = require("./operations/SchRosterTimeOff/createSchRoster.description");
const deleteSchRoster_description_1 = require("./operations/SchRosterTimeOff/deleteSchRoster.description");
const patchSchRoster_description_1 = require("./operations/SchRosterTimeOff/patchSchRoster.description");
exports.properties = [
    // 1️⃣ Resource Selector
    {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        options: [
            { name: 'Jobs', value: 'jobs' },
            { name: 'Work Order', value: 'workOrder' },
            { name: 'Work Order Transaction', value: 'jmWoTransaction' },
            { name: 'Rosters', value: 'schRosterTimeOff' },
            { name: 'Scheduling Resource', value: 'schResource' },
            { name: 'Scheduling Group', value: 'schGroup' },
            { name: 'Contact', value: 'sysContactFacade' },
        ],
        default: 'jobs',
    },
    // 2️⃣ Operations — Jobs (Create, Get, Update, List, Delete)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createJob' },
            { name: 'Get', value: 'getJob' },
            { name: 'Update', value: 'patchJob' },
            { name: 'List', value: 'getJobList' },
            { name: 'Delete', value: 'deleteJob' },
        ],
        default: 'createJob',
        displayOptions: { show: { resource: ['jobs'] } },
    },
    // 3️⃣ Operations — Work Orders (Create, Get, Update, List, Delete, Restore)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createWorkOrder' },
            { name: 'Get', value: 'getWorkOrder' },
            { name: 'Update', value: 'patchWorkOrder' },
            { name: 'List', value: 'getWorkOrderList' },
            { name: 'Delete', value: 'deleteWorkOrder' },
            { name: 'Restore', value: 'restoreWorkOrder' },
        ],
        default: 'createWorkOrder',
        displayOptions: { show: { resource: ['workOrder'] } },
    },
    // 4️⃣ Operations — Scheduling Resources (Create, Get, Update, List, Delete)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createSchResource' },
            { name: 'Get', value: 'getSchResource' },
            { name: 'Update', value: 'patchSchResource' },
            { name: 'List', value: 'getSchResourceList' },
            { name: 'Delete', value: 'deleteSchResource' },
        ],
        default: 'createSchResource',
        displayOptions: { show: { resource: ['schResource'] } },
    },
    // 5️⃣ Operations — Scheduling Groups (Create, Get, Update, List, Delete)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createSchGroup' },
            { name: 'Get', value: 'getSchGroup' },
            { name: 'Update', value: 'patchSchGroup' },
            { name: 'List', value: 'getSchGroupList' },
            { name: 'Delete', value: 'deleteSchGroup' },
        ],
        default: 'createSchGroup',
        displayOptions: { show: { resource: ['schGroup'] } },
    },
    // 5️⃣ Operations — Work Order Transactions (Create, Get, Update, List, Delete)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createJmWoTransaction' },
            { name: 'Get', value: 'getJmWoTransaction' },
            { name: 'Update', value: 'patchJmWoTransaction' },
            { name: 'List', value: 'getJmWoTransactionList' },
            { name: 'Delete', value: 'deleteJmWoTransaction' },
        ],
        default: 'createJmWoTransaction',
        displayOptions: { show: { resource: ['jmWoTransaction'] } },
    },
    // 5️⃣ Operations — Roster Time Offs (Create, Get, Update, List, Delete)
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create', value: 'createSchRosterTimeOff' },
            { name: 'Get', value: 'getSchRosterTimeOff' },
            { name: 'Update', value: 'patchSchRosterTimeOff' },
            { name: 'List', value: 'getSchRosterTimeOffList' },
            { name: 'Delete', value: 'deleteSchRosterTimeOff' },
        ],
        default: 'createSchRosterTimeOff',
        displayOptions: { show: { resource: ['schRosterTimeOff'] } },
    },
    // Contact Facade 
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        options: [
            { name: 'Create Company', value: 'createContactCompany' },
            { name: 'Create Individual', value: 'createContactIndividual' },
            { name: 'Contact List', value: 'getSysAddressList' },
            { name: 'Get Contact', value: 'getSysAddress' },
            { name: 'Get User', value: 'getSysUser' },
            { name: 'Get Employee', value: 'getTcEmployee' },
            { name: 'Get Vendor', value: 'getApVendor' },
            { name: 'Update Contact', value: 'patchSysAddress' },
            { name: 'Update User', value: 'patchSysUser' },
            { name: 'Update Employee', value: 'patchTcEmployee' },
            { name: 'Update Vendor', value: 'patchApVendor' },
        ],
        default: 'createContactIndividual',
        displayOptions: { show: { resource: ['sysContactFacade'] } },
    },
    // ---- Spread operation-specific parameter blocks ----
    // Jobs
    ...createJob_description_1.jobsCreateJobDescription,
    ...getJob_description_1.jobsGetJobDescription,
    ...patchJob_description_1.jobsPatchJobDescription,
    ...getJobList_description_1.jobsGetJobListDescription,
    ...deleteJob_description_1.jobsDeleteJobDescription,
    // Work Orders
    ...createWorkOrder_description_1.workOrderCreateDescription,
    ...getWorkOrder_description_1.workOrderGetDescription,
    ...patchWorkOrder_description_1.workOrderPatchDescription,
    ...getWorkOrderList_description_1.workOrderGetListDescription,
    ...deleteWorkOrder_description_1.workOrderDeleteDescription,
    ...restoreWorkOrder_description_1.workOrderRestoreDescription,
    // Scheduling Resources
    ...createSchResource_description_1.schResourceCreateDescription,
    ...getSchResource_description_1.schResourceGetDescription,
    ...patchSchResource_description_1.schResourcePatchDescription,
    ...getSchResourceList_description_1.schResourceGetListDescription,
    ...deleteSchResource_description_1.schResourceDeleteDescription,
    // Scheduling Groups
    ...createSchGroup_description_1.schGroupCreateDescription,
    ...getSchGroup_description_1.schGroupGetDescription,
    ...patchSchGroup_description_1.schGroupPatchDescription,
    ...getSchGroupList_description_1.schGroupGetListDescription,
    ...deleteSchGroup_description_1.schGroupDeleteDescription,
    // Work Order Transactions
    ...createJmWoTransaction_description_1.jmWoTransactionCreateDescription,
    ...getJmWoTransaction_description_1.jmWoTransactionGetDescription,
    ...patchJmWoTransaction_description_1.jmWoTransactionPatchDescription,
    ...getJmWoTransactionList_description_1.jmWoTransactionGetListDescription,
    ...deleteJmWoTransaction_description_1.jmWoTransactionDeleteDescription,
    // Rosters
    ...createSchRoster_description_1.schRosterTimeOffCreateDescription,
    // ...schRosterTimeOffGetDescription,
    ...patchSchRoster_description_1.schRosterTimeOffPatchDescription,
    // ...schRosterTimeOffGetListDescription,
    ...deleteSchRoster_description_1.schRosterTimeOffDeleteDescription,
    // Contact Facade
    ...createSysContactCompany_description_1.sysContactCreateCompanyDescription,
    ...createSysContactIndividual_description_1.sysContactCreateIndividualDescription,
    ...getSysAddress_description_1.sysAddressGetDescription,
    ...getSysUser_description_1.sysUserGetDescription,
    ...getTcEmployee_description_1.tcEmployeeGetDescription,
    ...getApVendor_description_1.apVendorGetDescription,
    ...getSysAddressList_description_1.sysAddressGetListDescription,
    ...patchSysUser_description_1.sysUserPatchDescription,
    ...patchSysAddress_description_1.sysAddressPatchDescription,
    ...patchTcEmployee_description_1.tcEmployeePatchDescription,
    ...patchApVendor_description_1.apVendorPatchDescription,
];

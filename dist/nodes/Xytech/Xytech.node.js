"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Xytech = void 0;
const descriptions_1 = require("./descriptions");
// --- JmJob IMPORTS (Existing) ---
const getJob_execute_1 = require("./operations/JmJob/getJob.execute");
const getJobList_execute_1 = require("./operations/JmJob/getJobList.execute");
const createJob_execute_1 = require("./operations/JmJob/createJob.execute");
const patchJob_execute_1 = require("./operations/JmJob/patchJob.execute");
const deleteJob_execute_1 = require("./operations/JmJob/deleteJob.execute");
const putJob_execute_1 = require("./operations/JmJob/putJob.execute");
// --- JmWorkOrder IMPORTS ---
const createWorkOrder_execute_1 = require("./operations/JmWorkOrder/createWorkOrder.execute");
const getWorkOrder_execute_1 = require("./operations/JmWorkOrder/getWorkOrder.execute");
const getWorkOrderList_execute_1 = require("./operations/JmWorkOrder/getWorkOrderList.execute");
const patchWorkOrder_execute_1 = require("./operations/JmWorkOrder/patchWorkOrder.execute");
const deleteWorkOrder_execute_1 = require("./operations/JmWorkOrder/deleteWorkOrder.execute");
const restoreWorkOrder_execute_1 = require("./operations/JmWorkOrder/restoreWorkOrder.execute");
// --- SchResource IMPORTS ---
const createSchResource_execute_1 = require("./operations/SchResource/createSchResource.execute");
const getSchResource_execute_1 = require("./operations/SchResource/getSchResource.execute");
const getSchResourceList_execute_1 = require("./operations/SchResource/getSchResourceList.execute");
const patchSchResource_execute_1 = require("./operations/SchResource/patchSchResource.execute");
const deleteSchResource_execute_1 = require("./operations/SchResource/deleteSchResource.execute");
// --- SchGroup IMPORTS ---
const createSchGroup_execute_1 = require("./operations/SchGroup/createSchGroup.execute");
const getSchGroup_execute_1 = require("./operations/SchGroup/getSchGroup.execute");
const getSchGroupList_execute_1 = require("./operations/SchGroup/getSchGroupList.execute");
const patchSchGroup_execute_1 = require("./operations/SchGroup/patchSchGroup.execute");
const deleteSchGroup_execute_1 = require("./operations/SchGroup/deleteSchGroup.execute");
// --- JmWoTransaction IMPORTS ---
const createJmWoTransaction_execute_1 = require("./operations/JmWoTransaction/createJmWoTransaction.execute");
const getJmWoTransaction_execute_1 = require("./operations/JmWoTransaction/getJmWoTransaction.execute");
const getJmWoTransactionList_execute_1 = require("./operations/JmWoTransaction/getJmWoTransactionList.execute");
const patchJmWoTransaction_execute_1 = require("./operations/JmWoTransaction/patchJmWoTransaction.execute");
const deleteJmWoTransaction_execute_1 = require("./operations/JmWoTransaction/deleteJmWoTransaction.execute");
// --- SchRosterTimeOff IMPORTS ---
const createSchRoster_execute_1 = require("./operations/SchRosterTimeOff/createSchRoster.execute");
// import { execGetSchRosterTimeOff } from './operations/SchRosterTimeOff/getSchRoster.execute';
// import { execGetSchRosterTimeOffList } from './operations/SchRosterTimeOff/getSchRosterList.execute';
const patchSchRoster_execute_1 = require("./operations/SchRosterTimeOff/patchSchRoster.execute");
const deleteSchRoster_execute_1 = require("./operations/SchRosterTimeOff/deleteSchRoster.execute");
// --- SysContactFacade IMPORTS ---
const createSysContactCompany_execute_1 = require("./operations/SysContactFacade/createSysContactCompany.execute");
const createSysContactIndividual_execute_1 = require("./operations/SysContactFacade/createSysContactIndividual.execute");
const getSysAddress_execute_1 = require("./operations/SysContactFacade/getSysAddress.execute");
const getSysAddressList_execute_1 = require("./operations/SysContactFacade/getSysAddressList.execute");
const getSysUser_execute_1 = require("./operations/SysContactFacade/getSysUser.execute");
const getTcEmployee_execute_1 = require("./operations/SysContactFacade/getTcEmployee.execute");
const getApVendor_execute_1 = require("./operations/SysContactFacade/getApVendor.execute");
const patchSysUser_execute_1 = require("./operations/SysContactFacade/patchSysUser.execute");
const patchSysAddress_execute_1 = require("./operations/SysContactFacade/patchSysAddress.execute");
const patchApVendor_execute_1 = require("./operations/SysContactFacade/patchApVendor.execute");
const patchTcEmployee_execute_1 = require("./operations/SysContactFacade/patchTcEmployee.execute");
// Adapters for exec functions that push into the 'out' array instead of returning an array
const wrapPushIntoOut = (fn) => {
    return async function (i, out) {
        await fn.call(this, i, out);
    };
};
// Adapters for exec functions that return an array of items
const wrapArrayReturning = (fn) => {
    return async function (i, out) {
        const res = await fn.call(this, i);
        if (Array.isArray(res) && out)
            out.push(...res);
    };
};
const handleDeleteJob = wrapPushIntoOut(deleteJob_execute_1.execDeleteJob);
const handlePutJob = wrapPushIntoOut(putJob_execute_1.execPutJob);
const handleDeleteWorkOrder = wrapPushIntoOut(deleteWorkOrder_execute_1.execDeleteWorkOrder);
const handleRestoreWorkOrder = wrapPushIntoOut(restoreWorkOrder_execute_1.execRestoreWorkOrder);
const handleDeleteSchResource = wrapPushIntoOut(deleteSchResource_execute_1.execDeleteSchResource);
const handleDeleteSchGroup = wrapPushIntoOut(deleteSchGroup_execute_1.execDeleteSchGroup);
const handleDeleteJmWoTransaction = wrapPushIntoOut(deleteJmWoTransaction_execute_1.execDeleteJmWoTransaction);
const handleDeleteSchRosterTimeOff = wrapArrayReturning(deleteSchRoster_execute_1.execDeleteSchRosterTimeOff);
class Xytech {
    constructor() {
        this.description = {
            displayName: 'Xytech',
            name: 'xytech',
            icon: 'file:xytech.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Xytech integration',
            defaults: { name: 'Xytech' },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'xytechApi', required: true }],
            usableAsTool: true,
            properties: descriptions_1.properties,
        };
    }
    async execute() {
        const items = this.getInputData();
        const out = [];
        const continueOnFail = this.continueOnFail();
        // Central routing table
        const handlers = {
            jobs: {
                getJob: getJob_execute_1.execGetJob,
                getJobList: getJobList_execute_1.execGetJobList,
                createJob: createJob_execute_1.execCreateJob,
                patchJob: patchJob_execute_1.execPatchJob,
                deleteJob: handleDeleteJob,
                putJob: handlePutJob,
            },
            workOrder: {
                createWorkOrder: createWorkOrder_execute_1.execCreateWorkOrder,
                getWorkOrder: getWorkOrder_execute_1.execGetWorkOrder,
                getWorkOrderList: getWorkOrderList_execute_1.execGetWorkOrderList,
                patchWorkOrder: patchWorkOrder_execute_1.execPatchWorkOrder,
                deleteWorkOrder: handleDeleteWorkOrder,
                restoreWorkOrder: handleRestoreWorkOrder,
            },
            schResource: {
                createSchResource: createSchResource_execute_1.execCreateSchResource,
                getSchResource: getSchResource_execute_1.execGetSchResource,
                getSchResourceList: getSchResourceList_execute_1.execGetSchResourceList,
                patchSchResource: patchSchResource_execute_1.execPatchSchResource,
                deleteSchResource: handleDeleteSchResource,
            },
            schGroup: {
                createSchGroup: createSchGroup_execute_1.execCreateSchGroup,
                getSchGroup: getSchGroup_execute_1.execGetSchGroup,
                getSchGroupList: getSchGroupList_execute_1.execGetSchGroupList,
                patchSchGroup: patchSchGroup_execute_1.execPatchSchGroup,
                deleteSchGroup: handleDeleteSchGroup,
            },
            jmWoTransaction: {
                createJmWoTransaction: createJmWoTransaction_execute_1.execCreateJmWoTransaction,
                getJmWoTransaction: getJmWoTransaction_execute_1.execGetJmWoTransaction,
                getJmWoTransactionList: getJmWoTransactionList_execute_1.execGetJmWoTransactionList,
                patchJmWoTransaction: patchJmWoTransaction_execute_1.execPatchJmWoTransaction,
                deleteJmWoTransaction: handleDeleteJmWoTransaction,
            },
            schRosterTimeOff: {
                createSchRosterTimeOff: createSchRoster_execute_1.execCreateSchRosterTimeOff,
                // getSchRosterTimeOff: execGetSchRosterTimeOff,
                // getSchRosterTimeOffList: execGetSchRosterTimeOffList,
                patchSchRosterTimeOff: patchSchRoster_execute_1.execPatchSchRosterTimeOff,
                deleteSchRosterTimeOff: handleDeleteSchRosterTimeOff,
            },
            // SysContactFacade handlers
            sysContactFacade: {
                createContactCompany: createSysContactCompany_execute_1.execCreateSysContactCompany,
                createContactIndividual: createSysContactIndividual_execute_1.execCreateSysContactIndividual,
                getSysAddress: getSysAddress_execute_1.execGetSysAddress,
                getSysAddressList: getSysAddressList_execute_1.execGetSysAddressList,
                getSysUser: getSysUser_execute_1.execGetSysUser,
                getTcEmployee: getTcEmployee_execute_1.execGetTcEmployee,
                getApVendor: getApVendor_execute_1.execGetApVendor,
                patchSysUser: patchSysUser_execute_1.execPatchSysUser,
                patchSysAddress: patchSysAddress_execute_1.execPatchSysAddress,
                patchTcEmployee: patchTcEmployee_execute_1.execPatchTcEmployee,
                patchApVendor: patchApVendor_execute_1.execPatchApVendor,
            },
        };
        for (let i = 0; i < items.length; i++) {
            try {
                const resource = this.getNodeParameter('resource', i);
                const operation = this.getNodeParameter('operation', i);
                const byResource = handlers[resource];
                const handler = byResource?.[operation];
                if (!handler) {
                    throw new Error(`Not implemented: ${resource}/${operation}`);
                }
                const result = await handler.call(this, i, out);
                if (Array.isArray(result)) {
                    out.push(...result);
                }
            }
            catch (error) {
                if (continueOnFail) {
                    out.push({
                        json: {
                            ok: false,
                            error: error.message,
                        },
                        pairedItem: { item: i },
                    });
                    continue;
                }
                throw error;
            }
        }
        return [out];
    }
}
exports.Xytech = Xytech;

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
// 🆕 --- JmWorkOrder IMPORTS (New) ---
const createWorkOrder_execute_1 = require("./operations/JmWorkOrder/createWorkOrder.execute");
const getWorkOrder_execute_1 = require("./operations/JmWorkOrder/getWorkOrder.execute");
const getWorkOrderList_execute_1 = require("./operations/JmWorkOrder/getWorkOrderList.execute");
const patchWorkOrder_execute_1 = require("./operations/JmWorkOrder/patchWorkOrder.execute");
const deleteWorkOrder_execute_1 = require("./operations/JmWorkOrder/deleteWorkOrder.execute");
const restoreWorkOrder_execute_1 = require("./operations/JmWorkOrder/restoreWorkOrder.execute");
// import { execPutWorkOrder } from './operations/JmWorkOrder/putWorkOrder.execute'; // Assuming PUT exists if PATCH does
// 🆕 --- SchResource IMPORTS ---
const createSchResource_execute_1 = require("./operations/SchResource/createSchResource.execute");
const getSchResource_execute_1 = require("./operations/SchResource/getSchResource.execute");
const getSchResourceList_execute_1 = require("./operations/SchResource/getSchResourceList.execute");
const patchSchResource_execute_1 = require("./operations/SchResource/patchSchResource.execute");
const deleteSchResource_execute_1 = require("./operations/SchResource/deleteSchResource.execute");
// Adapters for exec functions that push into the 'out' array instead of returning an array
const wrapPushIntoOut = (fn) => {
    return async function (i, out) {
        await fn.call(this, i, out);
    };
};
const handleDeleteJob = wrapPushIntoOut(deleteJob_execute_1.execDeleteJob);
const handlePutJob = wrapPushIntoOut(putJob_execute_1.execPutJob);
const handleDeleteWorkOrder = wrapPushIntoOut(deleteWorkOrder_execute_1.execDeleteWorkOrder);
const handleRestoreWorkOrder = wrapPushIntoOut(restoreWorkOrder_execute_1.execRestoreWorkOrder);
const handleDeleteSchResource = wrapPushIntoOut(deleteSchResource_execute_1.execDeleteSchResource);
// const handlePutWorkOrder = wrapPushIntoOut(execPutWorkOrder);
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
            properties: descriptions_1.properties,
        };
    }
    async execute() {
        const items = this.getInputData();
        const out = [];
        const continueOnFail = this.continueOnFail();
        // Central routing table for clarity & easier future expansion
        const handlers = {
            jobs: {
                getJob: getJob_execute_1.execGetJob,
                getJobList: getJobList_execute_1.execGetJobList,
                createJob: createJob_execute_1.execCreateJob,
                patchJob: patchJob_execute_1.execPatchJob,
                deleteJob: handleDeleteJob,
                putJob: handlePutJob,
            },
            // 🆕 WORK ORDER HANDLERS (singular)
            workOrder: {
                createWorkOrder: createWorkOrder_execute_1.execCreateWorkOrder,
                getWorkOrder: getWorkOrder_execute_1.execGetWorkOrder,
                getWorkOrderList: getWorkOrderList_execute_1.execGetWorkOrderList,
                patchWorkOrder: patchWorkOrder_execute_1.execPatchWorkOrder,
                deleteWorkOrder: handleDeleteWorkOrder,
                restoreWorkOrder: handleRestoreWorkOrder,
                // putWorkOrder: handlePutWorkOrder,
            },
            // 🆕 WORK ORDER HANDLERS (singular)
            schResource: {
                createSchResource: createSchResource_execute_1.execCreateSchResource,
                getSchResource: getSchResource_execute_1.execGetSchResource,
                getSchResourceList: getSchResourceList_execute_1.execGetSchResourceList,
                patchSchResource: patchSchResource_execute_1.execPatchSchResource,
                deleteSchResource: handleDeleteSchResource,
                // putSchResource: handlePutSchResource,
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
                // Some of your exec* functions return INodeExecutionData[],
                // others (delete/put) push into 'out' and return void.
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

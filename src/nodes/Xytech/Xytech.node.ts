// src/nodes/Xytech/Xytech.node.ts
import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import type { IDataObject } from 'n8n-workflow';

import { properties } from './descriptions';

// --- JmJob IMPORTS (Existing) ---
import { execGetJob } from './operations/JmJob/getJob.execute';
import { execGetJobList } from './operations/JmJob/getJobList.execute';
import { execCreateJob } from './operations/JmJob/createJob.execute';
import { execPatchJob } from './operations/JmJob/patchJob.execute';
import { execDeleteJob } from './operations/JmJob/deleteJob.execute';
import { execPutJob } from './operations/JmJob/putJob.execute';

// --- JmWorkOrder IMPORTS ---
import { execCreateWorkOrder } from './operations/JmWorkOrder/createWorkOrder.execute';
import { execGetWorkOrder } from './operations/JmWorkOrder/getWorkOrder.execute';
import { execGetWorkOrderList } from './operations/JmWorkOrder/getWorkOrderList.execute';
import { execPatchWorkOrder } from './operations/JmWorkOrder/patchWorkOrder.execute';
import { execDeleteWorkOrder } from './operations/JmWorkOrder/deleteWorkOrder.execute';
import { execRestoreWorkOrder } from './operations/JmWorkOrder/restoreWorkOrder.execute';

// --- SchResource IMPORTS ---
import { execCreateSchResource } from './operations/SchResource/createSchResource.execute';
import { execGetSchResource } from './operations/SchResource/getSchResource.execute';
import { execGetSchResourceList } from './operations/SchResource/getSchResourceList.execute';
import { execPatchSchResource } from './operations/SchResource/patchSchResource.execute';
import { execDeleteSchResource } from './operations/SchResource/deleteSchResource.execute';

// --- SchGroup IMPORTS ---
import { execCreateSchGroup } from './operations/SchGroup/createSchGroup.execute';
import { execGetSchGroup } from './operations/SchGroup/getSchGroup.execute';
import { execGetSchGroupList } from './operations/SchGroup/getSchGroupList.execute';
import { execPatchSchGroup } from './operations/SchGroup/patchSchGroup.execute';
import { execDeleteSchGroup } from './operations/SchGroup/deleteSchGroup.execute';

// --- JmWoTransaction IMPORTS ---
import { execCreateJmWoTransaction } from './operations/JmWoTransaction/createJmWoTransaction.execute';
import { execGetJmWoTransaction } from './operations/JmWoTransaction/getJmWoTransaction.execute';
import { execGetJmWoTransactionList } from './operations/JmWoTransaction/getJmWoTransactionList.execute';
import { execPatchJmWoTransaction } from './operations/JmWoTransaction/patchJmWoTransaction.execute';
import { execDeleteJmWoTransaction } from './operations/JmWoTransaction/deleteJmWoTransaction.execute';

// --- SchRosterTimeOff IMPORTS ---
import { execCreateSchRosterTimeOff } from './operations/SchRosterTimeOff/createSchRoster.execute';
// import { execGetSchRosterTimeOff } from './operations/SchRosterTimeOff/getSchRoster.execute';
// import { execGetSchRosterTimeOffList } from './operations/SchRosterTimeOff/getSchRosterList.execute';
import { execPatchSchRosterTimeOff } from './operations/SchRosterTimeOff/patchSchRoster.execute';
import { execDeleteSchRosterTimeOff } from './operations/SchRosterTimeOff/deleteSchRoster.execute';

// --- SysContactFacade IMPORTS ---
import { execCreateSysContactCompany } from './operations/SysContactFacade/createSysContactCompany.execute';
import { execCreateSysContactIndividual } from './operations/SysContactFacade/createSysContactIndividual.execute';
import { execGetSysAddress } from './operations/SysContactFacade/getSysAddress.execute';
import { execGetSysAddressList } from './operations/SysContactFacade/getSysAddressList.execute';
import { execGetSysUser } from './operations/SysContactFacade/getSysUser.execute';
import { execGetTcEmployee } from './operations/SysContactFacade/getTcEmployee.execute';
import { execGetApVendor } from './operations/SysContactFacade/getApVendor.execute';
import { execPatchSysUser } from './operations/SysContactFacade/patchSysUser.execute';
import { execPatchSysAddress } from './operations/SysContactFacade/patchSysAddress.execute';
import { execPatchApVendor } from './operations/SysContactFacade/patchApVendor.execute';
import { execPatchTcEmployee } from './operations/SysContactFacade/patchTcEmployee.execute';

type Handler = (
  this: IExecuteFunctions,
  itemIndex: number,
  out?: INodeExecutionData[],
) => Promise<INodeExecutionData[] | void>;

// Adapters for exec functions that push into the 'out' array instead of returning an array
const wrapPushIntoOut = (
  fn: (this: IExecuteFunctions, i: number, returnItems: Array<{ json: IDataObject }>) => Promise<void>,
): Handler => {
  return async function (this: IExecuteFunctions, i: number, out?: INodeExecutionData[]) {
    await fn.call(this, i, (out as unknown as Array<{ json: IDataObject }>));
  };
};
// Adapters for exec functions that return an array of items
const wrapArrayReturning = (
  fn: (this: IExecuteFunctions, i: number) => Promise<INodeExecutionData[]>,
): Handler => {
  return async function (this: IExecuteFunctions, i: number, out?: INodeExecutionData[]) {
    const res = await fn.call(this, i);
    if (Array.isArray(res) && out) out.push(...res);
  };
};
const handleDeleteJob = wrapPushIntoOut(execDeleteJob);
const handlePutJob = wrapPushIntoOut(execPutJob);

const handleDeleteWorkOrder = wrapPushIntoOut(execDeleteWorkOrder);
const handleRestoreWorkOrder = wrapPushIntoOut(execRestoreWorkOrder);

const handleDeleteSchResource = wrapPushIntoOut(execDeleteSchResource);
const handleDeleteSchGroup = wrapPushIntoOut(execDeleteSchGroup);
const handleDeleteJmWoTransaction = wrapPushIntoOut(execDeleteJmWoTransaction);
const handleDeleteSchRosterTimeOff = wrapArrayReturning(execDeleteSchRosterTimeOff);

export class Xytech implements INodeType {
  description: INodeTypeDescription = {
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
    properties,
  };

  async execute(this: IExecuteFunctions) {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const continueOnFail = this.continueOnFail();

    // Central routing table
    const handlers: Record<string, Record<string, Handler>> = {
      jobs: {
        getJob: execGetJob,
        getJobList: execGetJobList,
        createJob: execCreateJob,
        patchJob: execPatchJob,
        deleteJob: handleDeleteJob,
        putJob: handlePutJob,
      },
      workOrder: {
        createWorkOrder: execCreateWorkOrder,
        getWorkOrder: execGetWorkOrder,
        getWorkOrderList: execGetWorkOrderList,
        patchWorkOrder: execPatchWorkOrder,
        deleteWorkOrder: handleDeleteWorkOrder,
        restoreWorkOrder: handleRestoreWorkOrder,
      },
      schResource: {
        createSchResource: execCreateSchResource,
        getSchResource: execGetSchResource,
        getSchResourceList: execGetSchResourceList,
        patchSchResource: execPatchSchResource,
        deleteSchResource: handleDeleteSchResource,
      },
      schGroup: {
        createSchGroup: execCreateSchGroup,
        getSchGroup: execGetSchGroup,
        getSchGroupList: execGetSchGroupList,
        patchSchGroup: execPatchSchGroup,
        deleteSchGroup: handleDeleteSchGroup,
      },
      jmWoTransaction: {
        createJmWoTransaction: execCreateJmWoTransaction,
        getJmWoTransaction: execGetJmWoTransaction,
        getJmWoTransactionList: execGetJmWoTransactionList,
        patchJmWoTransaction: execPatchJmWoTransaction,
        deleteJmWoTransaction: handleDeleteJmWoTransaction,
      },
      schRosterTimeOff: {
        createSchRosterTimeOff: execCreateSchRosterTimeOff,
        // getSchRosterTimeOff: execGetSchRosterTimeOff,
        // getSchRosterTimeOffList: execGetSchRosterTimeOffList,
        patchSchRosterTimeOff: execPatchSchRosterTimeOff,
        deleteSchRosterTimeOff: handleDeleteSchRosterTimeOff,
      },
      // SysContactFacade handlers
      sysContactFacade: {
        createContactCompany: execCreateSysContactCompany,
        createContactIndividual: execCreateSysContactIndividual,
        getSysAddress: execGetSysAddress,
        getSysAddressList: execGetSysAddressList,
        getSysUser: execGetSysUser,
        getTcEmployee: execGetTcEmployee,
        getApVendor: execGetApVendor,
        patchSysUser: execPatchSysUser,
        patchSysAddress: execPatchSysAddress,
        patchTcEmployee: execPatchTcEmployee,
        patchApVendor: execPatchApVendor,

      },
    };

    for (let i = 0; i < items.length; i++) {
      try {
        const resource = this.getNodeParameter('resource', i) as string;
        const operation = this.getNodeParameter('operation', i) as string;

        const byResource = handlers[resource];
        const handler = byResource?.[operation];

        if (!handler) {
          throw new Error(`Not implemented: ${resource}/${operation}`);
        }

        const result = await handler.call(this, i, out);
        if (Array.isArray(result)) {
          out.push(...result);
        }
      } catch (error) {
        if (continueOnFail) {
          out.push({
            json: {
              ok: false,
              error: (error as Error).message,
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
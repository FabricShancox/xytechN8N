import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
} from 'n8n-workflow';
import { properties } from './descriptions';
import type { IDataObject } from 'n8n-workflow';

// --- JmJob IMPORTS (Existing) ---
import { execGetJob } from './operations/JmJob/getJob.execute';
import { execGetJobList } from './operations/JmJob/getJobList.execute';
import { execCreateJob } from './operations/JmJob/createJob.execute';
import { execPatchJob } from './operations/JmJob/patchJob.execute';
import { execDeleteJob } from './operations/JmJob/deleteJob.execute';
import { execPutJob } from './operations/JmJob/putJob.execute';

// 🆕 --- JmWorkOrder IMPORTS (New) ---
import { execCreateWorkOrder } from './operations/JmWorkOrder/createWorkOrder.execute';
import { execGetWorkOrder } from './operations/JmWorkOrder/getWorkOrder.execute';
import { execGetWorkOrderList } from './operations/JmWorkOrder/getWorkOrderList.execute';
import { execPatchWorkOrder } from './operations/JmWorkOrder/patchWorkOrder.execute';
import { execDeleteWorkOrder } from './operations/JmWorkOrder/deleteWorkOrder.execute';
import { execRestoreWorkOrder } from './operations/JmWorkOrder/restoreWorkOrder.execute';
// import { execPutWorkOrder } from './operations/JmWorkOrder/putWorkOrder.execute'; // Assuming PUT exists if PATCH does


// 🆕 --- SchResource IMPORTS ---
import { execCreateSchResource } from './operations/SchResource/createSchResource.execute';
import { execGetSchResource } from './operations/SchResource/getSchResource.execute';
import { execGetSchResourceList } from './operations/SchResource/getSchResourceList.execute';
import { execPatchSchResource } from './operations/SchResource/patchSchResource.execute';
import { execDeleteSchResource } from './operations/SchResource/deleteSchResource.execute';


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

const handleDeleteJob = wrapPushIntoOut(execDeleteJob);
const handlePutJob = wrapPushIntoOut(execPutJob);

const handleDeleteWorkOrder = wrapPushIntoOut(execDeleteWorkOrder);
const handleRestoreWorkOrder = wrapPushIntoOut(execRestoreWorkOrder);

const handleDeleteSchResource = wrapPushIntoOut(execDeleteSchResource);

// const handlePutWorkOrder = wrapPushIntoOut(execPutWorkOrder);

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
    properties,
  };

  async execute(this: IExecuteFunctions) {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const continueOnFail = this.continueOnFail();

    // Central routing table for clarity & easier future expansion
    const handlers: Record<string, Record<string, Handler>> = {
      jobs: {
        getJob: execGetJob,
        getJobList: execGetJobList,
        createJob: execCreateJob,
        patchJob: execPatchJob,
        deleteJob: handleDeleteJob,
        putJob: handlePutJob,
      },
      // 🆕 WORK ORDER HANDLERS (singular)
      workOrder: {
        createWorkOrder: execCreateWorkOrder,
        getWorkOrder: execGetWorkOrder,
        getWorkOrderList: execGetWorkOrderList,
        patchWorkOrder: execPatchWorkOrder,
        deleteWorkOrder: handleDeleteWorkOrder,
        restoreWorkOrder: handleRestoreWorkOrder,
        // putWorkOrder: handlePutWorkOrder,
      },
           // 🆕 WORK ORDER HANDLERS (singular)
      schResource: {
       createSchResource: execCreateSchResource,
       getSchResource: execGetSchResource,
       getSchResourceList: execGetSchResourceList,
       patchSchResource: execPatchSchResource,
       deleteSchResource: handleDeleteSchResource,
       // putSchResource: handlePutSchResource,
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

        // Some of your exec* functions return INodeExecutionData[],
        // others (delete/put) push into 'out' and return void.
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
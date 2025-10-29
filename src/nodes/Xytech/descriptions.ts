import type { INodeProperties } from 'n8n-workflow';

// --- JmJob IMPORTS ---
import { jobsGetJobDescription } from './operations/JmJob/getJob.description';
import { jobsGetJobListDescription } from './operations/JmJob/getJobList.description';
import { jobsCreateJobDescription } from './operations/JmJob/createJob.description';
import { jobsPatchJobDescription } from './operations/JmJob/patchJob.description';
import { jobsDeleteJobDescription } from './operations/JmJob/deleteJob.description';

// --- JmWorkOrder IMPORTS ---
import { workOrderGetDescription } from './operations/JmWorkOrder/getWorkOrder.description';
import { workOrderGetListDescription } from './operations/JmWorkOrder/getWorkOrderList.description';
import { workOrderCreateDescription } from './operations/JmWorkOrder/createWorkOrder.description';
import { workOrderPatchDescription } from './operations/JmWorkOrder/patchWorkOrder.description';
import { workOrderDeleteDescription } from './operations/JmWorkOrder/deleteWorkOrder.description';
import { workOrderRestoreDescription } from './operations/JmWorkOrder/restoreWorkOrder.description';

// --- SchResource IMPORTS ---
import { schResourceCreateDescription } from './operations/SchResource/createSchResource.description';
import { schResourceGetDescription } from './operations/SchResource/getSchResource.description';
import { schResourceGetListDescription } from './operations/SchResource/getSchResourceList.description';
import { schResourcePatchDescription } from './operations/SchResource/patchSchResource.description';
import { schResourceDeleteDescription } from './operations/SchResource/deleteSchResource.description';

// ------------------- MAIN EXPORT -------------------
export const properties: INodeProperties[] = [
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
  ...jobsGetJobDescription,
  ...jobsGetJobListDescription,
  ...jobsCreateJobDescription,
  ...jobsPatchJobDescription,
  ...jobsDeleteJobDescription,
  // ...jobsPutJobDescription
  
  // 🆕 Work Order Parameters
  ...workOrderGetDescription,
  ...workOrderGetListDescription,
  ...workOrderCreateDescription,
  ...workOrderPatchDescription,
  ...workOrderDeleteDescription,
  ...workOrderRestoreDescription,

    // 🆕 Work Order Parameters
  ...schResourceGetDescription,
  ...schResourceGetListDescription,
  ...schResourceCreateDescription,
  ...schResourcePatchDescription,
  ...schResourceDeleteDescription,
];
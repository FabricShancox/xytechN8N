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

// --- SchGroup IMPORTS ---
import { schGroupCreateDescription } from './operations/SchGroup/createSchGroup.description';
import { schGroupGetDescription } from './operations/SchGroup/getSchGroup.description';
import { schGroupGetListDescription } from './operations/SchGroup/getSchGroupList.description';
import { schGroupPatchDescription } from './operations/SchGroup/patchSchGroup.description';
import { schGroupDeleteDescription } from './operations/SchGroup/deleteSchGroup.description';

// --- JmWoTransaction IMPORTS ---
import { jmWoTransactionCreateDescription } from './operations/JmWoTransaction/createJmWoTransaction.description';
import { jmWoTransactionGetDescription } from './operations/JmWoTransaction/getJmWoTransaction.description';
import { jmWoTransactionGetListDescription } from './operations/JmWoTransaction/getJmWoTransactionList.description';
import { jmWoTransactionPatchDescription } from './operations/JmWoTransaction/patchJmWoTransaction.description';
import { jmWoTransactionDeleteDescription } from './operations/JmWoTransaction/deleteJmWoTransaction.description';

// --- SysContactFacade IMPORTS ---
import { sysContactCreateCompanyDescription } from './operations/SysContactFacade/createSysContactCompany.description';
import { sysContactCreateIndividualDescription } from './operations/SysContactFacade/createSysContactIndividual.description';
import { sysAddressGetDescription } from './operations/SysContactFacade/getSysAddress.description';
import { sysUserGetDescription } from './operations/SysContactFacade/getSysUser.description';
import { tcEmployeeGetDescription } from './operations/SysContactFacade/getTcEmployee.description';
import { tcEmployeePatchDescription } from './operations/SysContactFacade/patchTcEmployee.description';
import { apVendorGetDescription } from './operations/SysContactFacade/getApVendor.description';
import { apVendorPatchDescription } from './operations/SysContactFacade/patchApVendor.description';
import { sysAddressGetListDescription } from './operations/SysContactFacade/getSysAddressList.description';
import { sysUserPatchDescription } from './operations/SysContactFacade/patchSysUser.description';
import { sysAddressPatchDescription } from './operations/SysContactFacade/patchSysAddress.description';

// --- SchRosterTimeOff IMPORTS ---
import { schRosterTimeOffCreateDescription } from './operations/SchRosterTimeOff/createSchRoster.description';
import { schRosterTimeOffDeleteDescription } from './operations/SchRosterTimeOff/deleteSchRoster.description';
import { schRosterTimeOffPatchDescription } from './operations/SchRosterTimeOff/patchSchRoster.description';

export const properties: INodeProperties[] = [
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
  ...jobsCreateJobDescription,
  ...jobsGetJobDescription,
  ...jobsPatchJobDescription,
  ...jobsGetJobListDescription,
  ...jobsDeleteJobDescription,

  // Work Orders
  ...workOrderCreateDescription,
  ...workOrderGetDescription,
  ...workOrderPatchDescription,
  ...workOrderGetListDescription,
  ...workOrderDeleteDescription,
  ...workOrderRestoreDescription,

  // Scheduling Resources
  ...schResourceCreateDescription,
  ...schResourceGetDescription,
  ...schResourcePatchDescription,
  ...schResourceGetListDescription,
  ...schResourceDeleteDescription,

  // Scheduling Groups
  ...schGroupCreateDescription,
  ...schGroupGetDescription,
  ...schGroupPatchDescription,
  ...schGroupGetListDescription,
  ...schGroupDeleteDescription,

  // Work Order Transactions
  ...jmWoTransactionCreateDescription,
  ...jmWoTransactionGetDescription,
  ...jmWoTransactionPatchDescription,
  ...jmWoTransactionGetListDescription,
  ...jmWoTransactionDeleteDescription,

  // Rosters

  ...schRosterTimeOffCreateDescription,
  // ...schRosterTimeOffGetDescription,
  ...schRosterTimeOffPatchDescription,
  // ...schRosterTimeOffGetListDescription,
  ...schRosterTimeOffDeleteDescription,

  // Contact Facade
  ...sysContactCreateCompanyDescription,
  ...sysContactCreateIndividualDescription,
  ...sysAddressGetDescription,
  ...sysUserGetDescription,
  ...tcEmployeeGetDescription,
  ...apVendorGetDescription,
  ...sysAddressGetListDescription,
  ...sysUserPatchDescription,
  ...sysAddressPatchDescription,
  ...tcEmployeePatchDescription,
  ...apVendorPatchDescription,



];
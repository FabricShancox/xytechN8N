import type { INodeProperties } from 'n8n-workflow';

export const workOrderRestoreDescription: INodeProperties[] = [
  {
    displayName: 'Work Order No',
    name: 'wo_no_seq',
    type: 'string',
    required: true,
    default: '',
    description: 'The wo_no_seq of the work order to restore (e.g., 1139864-1)',
    displayOptions: { show: { resource: ['workOrder'], operation: ['restoreWorkOrder'] } },
  }]
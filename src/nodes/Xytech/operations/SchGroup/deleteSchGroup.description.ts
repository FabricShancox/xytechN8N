import type { INodeProperties } from 'n8n-workflow';

export const schGroupDeleteDescription: INodeProperties[] = [
  {
    displayName: 'Group Code',
    name: 'group_code',
    type: 'string',
    required: true,
    default: '',
    description: 'The group_code of the Scheduling Group to delete',
    displayOptions: { show: { resource: ['schGroup'], operation: ['deleteSchGroup'] } },
  }]
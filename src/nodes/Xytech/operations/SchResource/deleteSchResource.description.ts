import type { INodeProperties } from 'n8n-workflow';

export const schResourceDeleteDescription: INodeProperties[] = [
  {
    displayName: 'Resource Code',
    name: 'resource_code',
    type: 'string',
    required: true,
    default: '',
    description: 'The resource_code of the Scheduling Resource to delete',
    displayOptions: { show: { resource: ['schResource'], operation: ['deleteSchResource'] } },
  }]
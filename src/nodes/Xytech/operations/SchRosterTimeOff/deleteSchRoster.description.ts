import type { INodeProperties } from 'n8n-workflow';
import {
  customHeadersParameter,
  customQueryParamsParameter,
} from '../../utils/parameters/ui/params.headers';

export const schRosterTimeOffDeleteDescription: INodeProperties[] = [
  {
    displayName: 'Transaction No',
    name: 'trx_no',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1253984',
    description: 'The roster time-off transaction number to delete.',
    displayOptions: { show: { resource: ['schRosterTimeOff'], operation: ['deleteSchRosterTimeOff'] } },
  },

  // Optional request-level parameters
  {
    displayName: 'Parameters',
    name: 'deleteParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['schRosterTimeOff'], operation: ['deleteSchRosterTimeOff'] } },
    options: [
      customHeadersParameter,
      customQueryParamsParameter,
    ],
  },
];
// src/nodes/Xytech/operations/JmWoTransaction/deleteJmWoTransaction.description.ts
import type { INodeProperties } from 'n8n-workflow';
import {
  customHeadersParameter,
  customQueryParamsParameter,
} from '../../utils/parameters/ui/params.headers';

export const jmWoTransactionDeleteDescription: INodeProperties[] = [
  {
    displayName: 'Work Order No',
    name: 'wo_no_seq',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1139981-1',
    description: 'Parent Work Order key used in the endpoint path.',
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
  },
  {
    displayName: 'Transaction No',
    name: 'trx_no',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1253984',
    description: 'The transaction number to delete.',
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
  },

  // Optional request-level parameters
  {
    displayName: 'Parameters',
    name: 'deleteParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
    options: [
      // You typically don’t need SaveArgument for DELETE on this endpoint,
      // so we only expose custom headers & query params for flexibility.
      customHeadersParameter,
      customQueryParamsParameter,
    ],
  },
];
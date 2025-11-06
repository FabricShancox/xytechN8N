// src/nodes/Xytech/operations/JmWoTransaction/getJmWoTransaction.description.ts
import type { INodeProperties } from 'n8n-workflow';
import { jmWoTransactionFieldOptions } from '../../schemas/JmWoTransaction.fields';
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';

// ⬅️ Import modular UI fragments
import {
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
} from '../../utils/parameters/ui/params.parameters';
import {
  customQueryParamsParameter,
  customHeadersParameter,
  saveArgumentParameter,
} from '../../utils/parameters/ui/params.headers';
import { createResultColumnsStandardFields } from '../../utils/parameters/ui/params.fields';
import { useCustomResultColumnsToggle } from '../../utils/parameters/ui/params.ui';

// Build result-columns selector from the JmWoTransaction schema
const resultColumnsStandardFieldsParameter =
  createResultColumnsStandardFields(jmWoTransactionFieldOptions);

export const jmWoTransactionGetDescription: INodeProperties[] = [
  // Required identifiers
  {
    displayName: 'Work Order No/Seq',
    name: 'wo_no_seq',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1139981-1',
    description: 'Parent Work Order key used in the endpoint path.',
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
  },
  {
    displayName: 'Transaction No',
    name: 'trx_no',
    type: 'string',
    required: true,
    default: '',
    placeholder: 'e.g. 1253984',
    description: 'The transaction number to retrieve.',
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
  },

  // 👇 Result Columns UI (top-level)
  // {
  //   ...useCustomResultColumnsToggle,
  //   displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
  // },
  // {
  //   ...resultColumnsStandardFieldsParameter,
  //   description:
  //     'Fields from the JmWoTransaction schema to include under "jm_wo_transaction".',
  //   displayOptions: {
  //     show: {
  //       resource: ['jmWoTransaction'],
  //       operation: ['getJmWoTransaction'],
  //       useCustomResultColumns: [false],
  //     },
  //   },
  // },
  // {
  //   ...resultColumnsCustomField,
  //   displayOptions: {
  //     show: {
  //       resource: ['jmWoTransaction'],
  //       operation: ['getJmWoTransaction'],
  //       useCustomResultColumns: [true],
  //     },
  //   },
  // },

  // Optional parameters (grouped)
  {
    displayName: 'Parameters',
    name: 'getRecordParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
    options: [
      // fetch options
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,

      // common request options
      saveArgumentParameter,        // keep for parity; not typically needed for GET but harmless
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
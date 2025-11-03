// src/nodes/Xytech/operations/JmWoTransaction/getJmWoTransactionList.description.ts
import type { INodeProperties } from 'n8n-workflow';
import { jmWoTransactionFieldOptions } from '../../schemas/JmWoTransaction.fields';
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';

// Common param fragments
import {
  alternateKeyHandlingParameter,
  nullValueHandlingParameter,
  listPageSizeParameter,
  listPageParameter,
} from '../../utils/parameters/ui/params.parameters';

import {
  customQueryParamsParameter,
  customHeadersParameter,
} from '../../utils/parameters/ui/params.headers';

import {
  createSortParameter,
  createQueryBuilder,
  createResultColumnsStandardFields,
} from '../../utils/parameters/ui/params.fields';

import {
  queryCustomField,
  useCustomQueryToggle,
  useCustomResultColumnsToggle,
} from '../../utils/parameters/ui/params.ui';

// Instantiate reusable fields using the JmWoTransaction schema options
const sortParameter = createSortParameter(jmWoTransactionFieldOptions);
const queryBuilderParameter = createQueryBuilder(jmWoTransactionFieldOptions);
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(jmWoTransactionFieldOptions);

const RESOURCE = 'jmWoTransaction';
const OPERATION = 'getJmWoTransactionList';

export const jmWoTransactionGetListDescription: INodeProperties[] = [
  // ── Query (top-level) ────────────────────────────────────────────────────────
  {
    ...useCustomQueryToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...queryCustomField,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [true] } },
  },
  {
    ...queryBuilderParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION], useCustomQuery: [false] } },
  },

  // ── Result Columns (top-level) ──────────────────────────────────────────────
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the JmWoTransaction schema to include in the list.',
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomResultColumns: [false],
      },
    },
  },
  {
    ...resultColumnsCustomField,
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomResultColumns: [true],
      },
    },
  },

  // ── Pagination (top-level) ─────────────────────────────────────────────────
  {
    ...listPageSizeParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...listPageParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },

  // ── Optional parameters (collection) ────────────────────────────────────────
  {
    displayName: 'Parameters',
    name: 'getListParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    options: [
      // Fetch behavior
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,

      // Sorting
      sortParameter,

      // Common request-level options
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
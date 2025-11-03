// src/nodes/Xytech/operations/SysAddress/getSysAddressList.description.ts
import type { INodeProperties } from 'n8n-workflow';

// ✅ Use the function export, not the array
import { sysAddressFieldOptionsFn } from '../../schemas/SysAddress.fields';

import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';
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

// 🔧 Instantiate reusable fields using the SysAddress schema options (functions)
const sortParameter = createSortParameter(sysAddressFieldOptionsFn);
const queryBuilderParameter = createQueryBuilder(sysAddressFieldOptionsFn);
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(sysAddressFieldOptionsFn);

// If your Address ops live under the Contact resource (as we set earlier):
const RESOURCE = 'sysContactFacade';
const OPERATION = 'getSysAddressList';

export const sysAddressGetListDescription: INodeProperties[] = [
  // --- Query UI ---
  {
    ...useCustomQueryToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...queryCustomField,
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomQuery: [true],
      },
    },
  },
  {
    ...queryBuilderParameter,
    displayOptions: {
      show: {
        resource: [RESOURCE],
        operation: [OPERATION],
        useCustomQuery: [false],
      },
    },
  },

  // --- Result Columns ---
  {
    ...useCustomResultColumnsToggle,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...resultColumnsStandardFieldsParameter,
    description: 'Fields from the SysAddress schema to include in the list.',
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

  // --- Pagination ---
  {
    ...listPageSizeParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },
  {
    ...listPageParameter,
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
  },

  // --- Optional Parameters (Collection) ---
  {
    displayName: 'Parameters',
    name: 'getListParameters',
    type: 'collection',
    placeholder: 'Optional parameters',
    default: {},
    displayOptions: { show: { resource: [RESOURCE], operation: [OPERATION] } },
    options: [
      alternateKeyHandlingParameter,
      nullValueHandlingParameter,
      sortParameter,
      customQueryParamsParameter,
      customHeadersParameter,
    ],
  },
];
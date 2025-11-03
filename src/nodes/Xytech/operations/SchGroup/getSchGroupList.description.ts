// src/nodes/Xytech/operations/SchGroup/getSchGroupList.description.ts
import type { INodeProperties } from 'n8n-workflow';
import { schGroupFieldOptions } from '../../schemas/SchGroup.fields';
import { resultColumnsCustomField } from '../../utils/parameters/ui/resultColumns.description';

// ⬅️ Import from modular files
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

// Instantiate reusable fields using the SchGroup schema options
const sortParameter = createSortParameter(schGroupFieldOptions);
const queryBuilderParameter = createQueryBuilder(schGroupFieldOptions);
const resultColumnsStandardFieldsParameter = createResultColumnsStandardFields(schGroupFieldOptions);

const RESOURCE = 'schGroup';
const OPERATION = 'getSchGroupList';

export const schGroupGetListDescription: INodeProperties[] = [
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
    description: 'Fields from the SchGroup schema to include in the list.',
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
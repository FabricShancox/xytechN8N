import type { INodeProperties } from 'n8n-workflow';

/** Alternate Key Handling boolean parameter. */
export const alternateKeyHandlingParameter: INodeProperties = {
  displayName: 'Alternate Key Handling',
  name: 'alternatekeyhandling',
  type: 'boolean',
  default: false,
};

/** Null Value Handling boolean parameter. */
export const nullValueHandlingParameter: INodeProperties = {
  displayName: 'Null Value Handling',
  name: 'nullvaluehandling',
  type: 'boolean',
  default: false,
};

/** Page Size number parameter (used for list operations). */
export const listPageSizeParameter: INodeProperties = {
  displayName: 'Page Size',
  name: 'listPageSize',
  type: 'number',
  typeOptions: { minValue: 1 },
  default: 25,
  required: true,
};

/** Page number parameter (used for list operations). */
export const listPageParameter: INodeProperties = {
  displayName: 'Page',
  name: 'listPage',
  type: 'number',
  typeOptions: { minValue: 1 },
  default: 1,
  required: true,
};
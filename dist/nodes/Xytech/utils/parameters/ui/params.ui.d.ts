import type { INodeProperties } from 'n8n-workflow';
/** Boolean toggle for enabling Custom Query JSON input (from query.description.ts). */
export declare const useCustomQueryToggle: INodeProperties;
/** Boolean toggle for enabling Custom Result Columns JSON input. */
export declare const useCustomResultColumnsToggle: INodeProperties;
/** Boolean toggle for enabling custom fields (Create/Patch). */
export declare const addCustomFieldsToggle: INodeProperties;
/** Custom Query JSON Field (from query.description.ts). */
export declare const queryCustomField: INodeProperties;
/** Custom fields collection structure for Create/Patch (uses fieldId). */
export declare const createCustomFieldsCollection: INodeProperties;
/** Custom fields collection structure for Patch (uses name). */
export declare const patchCustomFieldsCollection: INodeProperties;

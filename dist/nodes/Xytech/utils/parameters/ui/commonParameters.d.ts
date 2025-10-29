import type { INodeProperties } from 'n8n-workflow';
/**
 * Custom Headers fixedCollection parameter.
 * Used in: getJob, getJobList, patchJob, deleteJob.
 */
export declare const customHeadersParameter: INodeProperties;
/**
 * Sort fixedCollection parameter.
 * Used in: getJobList (and other list operations).
 * NOTE: The 'options' property requires jmJobFieldOptions, which must be imported
 * or passed in by the consuming file. For simplicity in the common file,
 * we will keep the structure and let the consuming file supply jmJobFieldOptions().
 */
export declare function createSortParameter(jmJobFieldOptions: () => Array<{
    name: string;
    value: string;
}>): INodeProperties;
/**
 * Creates the Query (Builder) fixedCollection parameter.
 * Depends on a function (fieldOptions) that provides schema options.
 * This structure is used in getJobList.
 */
export declare function createQueryBuilder(fieldOptions: () => Array<{
    name: string;
    value: string;
}>): INodeProperties;
/**
 * Creates the Result Columns (Standard Fields) multiOptions parameter.
 * Used in: getJob, getJobList.
 */
export declare function createResultColumnsStandardFields(fieldOptions: () => Array<{
    name: string;
    value: string;
}>): INodeProperties;
/**
 * Alternate Key Handling boolean parameter.
 * Used in: getJob, getJobList.
 */
export declare const alternateKeyHandlingParameter: INodeProperties;
/**
 * Null Value Handling boolean parameter.
 * Used in: getJob, getJobList.
 */
export declare const nullValueHandlingParameter: INodeProperties;
/**
 * Page Size number parameter (used for list operations).
 * Name: 'listPageSize'
 */
export declare const listPageSizeParameter: INodeProperties;
/**
 * Page number parameter (used for list operations).
 * Name: 'listPage'
 */
export declare const listPageParameter: INodeProperties;
/**
 * Boolean toggle for enabling Custom Query JSON input.
 * Used in: getJobList (for query).
 */
export declare const useCustomQueryToggle: INodeProperties;
/**
 * Boolean toggle for enabling Custom Result Columns JSON input.
 * Used in: getJob, getJobList (for resultColumns).
 */
export declare const useCustomResultColumnsToggle: INodeProperties;
/**
 * Creates the Fields to Update fixedCollection parameter for PATCH operations.
 * Depends on a function (fieldOptions) that provides schema options.
 */
export declare function createFieldsToUpdateParameter(fieldOptions: () => Array<{
    name: string;
    value: string;
}>): INodeProperties;
/**
 * Custom Query Params fixedCollection parameter.
 * Used in: getJob, getJobList, deleteJob.
 */
export declare const customQueryParamsParameter: INodeProperties;
/**
 * SaveArgument JSON parameter.
 * Used in: getJob, getJobList, patchJob, deleteJob.
 */
export declare const saveArgumentParameter: INodeProperties;
/**
 * Boolean toggle for enabling custom fields (Create/Patch).
 * Name: 'addCustomFields' (from createJob.description.ts)
 */
export declare const addCustomFieldsToggle: INodeProperties;
/**
 * Custom fields collection structure for Create/Patch.
 * Names: 'fieldId'/'name' and 'value' differ between create/patch; standardizing on 'fieldId' and 'value' for Create.
 */
export declare const createCustomFieldsCollection: INodeProperties;
/**
 * Custom fields collection structure for Patch.
 * This version uses 'name' for the field ID, as seen in patchJob.description.ts
 */
export declare const patchCustomFieldsCollection: INodeProperties;

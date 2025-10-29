import type { INodeProperties } from 'n8n-workflow';
type FieldOptionsFn = () => Array<{
    name: string;
    value: string;
}>;
/** Creates the Sort fixedCollection parameter. */
export declare function createSortParameter(fieldOptions: FieldOptionsFn): INodeProperties;
/** Creates the Query (Builder) fixedCollection parameter. */
export declare function createQueryBuilder(fieldOptions: FieldOptionsFn): INodeProperties;
/** Creates the Result Columns (Standard Fields) multiOptions parameter. */
export declare function createResultColumnsStandardFields(fieldOptions: FieldOptionsFn): INodeProperties;
/** Creates the Fields to Update fixedCollection parameter for PATCH/CREATE operations. */
export declare function createFieldsToUpdateParameter(fieldOptions: FieldOptionsFn): INodeProperties;
export {};

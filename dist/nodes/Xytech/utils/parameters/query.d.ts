import type { IDataObject } from 'n8n-workflow';
export type BuilderCondition = {
    field: string;
    operator: '$eq' | '$ne' | '$gt' | '$gte' | '$lt' | '$lte';
    value: string;
} | {
    field: string;
    operator: '$in' | '$notin' | '$likeand';
    values: IDataObject;
} | {
    field: string;
    operator: '$range';
    from: string;
    to: string;
};
export declare function buildQueryFromBuilder(conds: BuilderCondition[]): string;
export declare function normalizeCustomQuery(input: unknown): string;

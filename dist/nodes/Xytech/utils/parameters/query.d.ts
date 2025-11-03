export type BuilderCondition = {
    field: string;
    operator: '$eq' | '$ne' | '$gt' | '$gte' | '$lt' | '$lte';
    value: any;
} | {
    field: string;
    operator: '$in' | '$notin' | '$likeand';
    values: any;
} | {
    field: string;
    operator: '$range';
    from?: any;
    to?: any;
};
export declare function buildQueryFromBuilder(conds: BuilderCondition[]): string;
export declare function normalizeCustomQuery(input: unknown): string;

export declare const apVendorFields: string[];
export declare const apVendorFieldsCsv: (subset?: string[] | string) => string;
export declare const apVendorSchemaObject: {
    [x: string]: any;
};
export declare const apVendorSchemaProperties: {
    [x: string]: any;
};
/** Function form (recommended for params that expect a factory) */
export declare const apVendorFieldOptionsFn: () => Array<{
    name: string;
    value: string;
}>;
/** Materialized array form (if your caller wants a plain array) */
export declare const apVendorFieldOptions: {
    name: string;
    value: string;
}[];
export declare function getApVendorFieldInfo(field: string): any | undefined;

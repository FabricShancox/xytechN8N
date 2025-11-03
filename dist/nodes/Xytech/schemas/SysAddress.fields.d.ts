export declare const sysAddressFields: string[];
export declare const sysAddressFieldsCsv: (subset?: string[] | string) => string;
export declare const sysAddressSchemaObject: {
    [x: string]: any;
};
export declare const sysAddressSchemaProperties: {
    [x: string]: any;
};
/** Function form (recommended for params that expect a factory) */
export declare const sysAddressFieldOptionsFn: () => Array<{
    name: string;
    value: string;
}>;
/** Materialized array form (if your caller wants a plain array) */
export declare const sysAddressFieldOptions: {
    name: string;
    value: string;
}[];
export declare function getSysAddressFieldInfo(field: string): any | undefined;

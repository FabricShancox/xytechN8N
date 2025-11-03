/**
 * Wrap the factory fn to *always* return filtered results.
 */
export declare const sysContactFieldOptionsFn: () => {
    name: string;
    value: string;
}[];
export declare const sysContactFieldOptions: {
    name: string;
    value: string;
}[];
export declare const sysContactFields: string[];
export declare const sysContactFieldsCsv: (subset?: string[] | string) => string;
export declare const sysContactSchemaObject: {
    [x: string]: any;
};
export declare const sysContactSchemaProperties: {
    [x: string]: any;
};
export declare const sysUserFieldOptionsFn: () => Array<{
    name: string;
    value: string;
}>;
export declare const sysUserFieldOptions: {
    name: string;
    value: string;
}[];
export declare const sysUserFieldsList: string[];
export declare const sysUserSchemaProperties: {
    [x: string]: any;
};
export declare const arCustomerFieldOptionsFn: () => Array<{
    name: string;
    value: string;
}>;
export declare const arCustomerFieldOptions: {
    name: string;
    value: string;
}[];
export declare const arCustomerFieldsList: string[];
export declare const arCustomerSchemaProperties: {
    [x: string]: any;
};
export declare const apVendorFieldOptionsFn: () => Array<{
    name: string;
    value: string;
}>;
export declare const apVendorFieldOptions: {
    name: string;
    value: string;
}[];
export declare const apVendorFieldsList: string[];
export declare const apVendorSchemaProperties: {
    [x: string]: any;
};

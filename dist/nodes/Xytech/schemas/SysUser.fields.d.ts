export declare const sysUserFields: string[];
export declare const sysUserFieldsCsv: (subset?: string[] | string) => string;
export declare const sysUserSchemaObject: {
    [x: string]: any;
};
export declare const sysUserSchemaProperties: {
    [x: string]: any;
};
export declare function getSysUserFieldInfo(field: string): any | undefined;
export declare const sysUserFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

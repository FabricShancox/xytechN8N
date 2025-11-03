export declare const sysContactFields: string[];
export declare const sysContactFieldsCsv: (subset?: string[] | string) => string;
export declare const sysContactSchemaObject: {
    [x: string]: any;
};
export declare const sysContactSchemaProperties: {
    [x: string]: any;
};
export declare function getSysContactFieldInfo(field: string): any | undefined;
export declare const sysContactFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

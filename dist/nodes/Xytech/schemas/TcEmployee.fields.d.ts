export declare const tcEmployeeFields: string[];
export declare const tcEmployeeFieldsCsv: (subset?: string[] | string) => string;
export declare const tcEmployeeSchemaObject: {
    [x: string]: any;
};
export declare const tcEmployeeSchemaProperties: {
    [x: string]: any;
};
export declare function getTcEmployeeFieldInfo(field: string): any | undefined;
export declare const tcEmployeeFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

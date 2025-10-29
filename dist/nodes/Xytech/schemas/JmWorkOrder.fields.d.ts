export declare const jmWorkOrderFields: string[];
export declare const jmWorkOrderFieldsCsv: (subset?: string[] | string) => string;
export declare const jmWorkOrderSchemaObject: {
    [x: string]: any;
};
export declare const jmWorkOrderSchemaProperties: {
    [x: string]: any;
};
export declare function getJmWorkOrderFieldInfo(field: string): any | undefined;
export declare const jmWorkOrderFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

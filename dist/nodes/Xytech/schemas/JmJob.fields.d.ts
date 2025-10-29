export declare const jmJobFields: string[];
export declare const jmJobFieldsCsv: (subset?: string[] | string) => string;
export declare const jmJobSchemaObject: {
    [x: string]: any;
};
export declare const jmJobSchemaProperties: {
    [x: string]: any;
};
export declare function getJmJobFieldInfo(field: string): any | undefined;
export declare const jmJobFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

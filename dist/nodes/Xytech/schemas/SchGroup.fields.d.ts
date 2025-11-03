export declare const schGroupFields: string[];
export declare const schGroupFieldsCsv: (subset?: string[] | string) => string;
export declare const schGroupSchemaObject: {
    [x: string]: any;
};
export declare const schGroupSchemaProperties: {
    [x: string]: any;
};
export declare function getSchGroupFieldInfo(field: string): any | undefined;
export declare const schGroupFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

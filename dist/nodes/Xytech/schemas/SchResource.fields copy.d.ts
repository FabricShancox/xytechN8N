export declare const schResourceFields: string[];
export declare const schResourceFieldsCsv: (subset?: string[] | string) => string;
export declare const schResourceSchemaObject: {
    [x: string]: any;
};
export declare const schResourceSchemaProperties: {
    [x: string]: any;
};
export declare function getSchResourceFieldInfo(field: string): any | undefined;
export declare const schResourceFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

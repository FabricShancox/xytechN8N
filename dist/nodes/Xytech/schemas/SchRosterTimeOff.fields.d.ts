/**
 * Endpoints (per SchRosterTimeOff spec)
 * - Create: POST /SchRosterTimeOff
 * - Record ops use: /SchRosterTimeOff/{keyName_jm_wo_transaction}={keyValue_jm_wo_transaction}
 */
export declare const POST_PATH_CREATE_SPEC = "/SchRosterTimeOff";
export declare const POST_PATH_CREATE_ACTUAL = "/SchRosterTimeOff";
export declare const schRosterTimeOffFields: string[];
export declare const schRosterTimeOffFieldsCsv: (subset?: string[] | string) => string;
export declare const schRosterTimeOffSchemaObject: {
    [x: string]: any;
};
export declare const schRosterTimeOffSchemaProperties: {
    [x: string]: any;
};
export declare function getJmWoTransactionFieldInfo(field: string): any | undefined;
export declare const schRosterTimeOffFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

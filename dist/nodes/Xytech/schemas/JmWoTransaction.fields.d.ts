/**
 * Endpoints
 * Spec shows a base POST at /JmWoTransaction, but your deployment uses:
 *   /JmWoTransaction/wo_no_seq={wo_no_seq}/jm_wo_transaction
 * Expose both so callers can pick via transport options or node params.
 */
export declare const POST_PATH_CREATE_SPEC = "/JmWoTransaction";
export declare const POST_PATH_CREATE_ACTUAL = "/JmWoTransaction/wo_no_seq={wo_no_seq}/jm_wo_transaction";
export declare const jmWoTransactionFields: string[];
export declare const jmWoTransactionFieldsCsv: (subset?: string[] | string) => string;
export declare const jmWoTransactionSchemaObject: {
    [x: string]: any;
};
export declare const jmWoTransactionSchemaProperties: {
    [x: string]: any;
};
export declare function getJmWoTransactionFieldInfo(field: string): any | undefined;
export declare const jmWoTransactionFieldOptions: () => Array<{
    name: string;
    value: string;
}>;

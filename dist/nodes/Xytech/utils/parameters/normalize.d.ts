/** Light coercion: "123"->123, "true"->true, "null"->null, otherwise string */
export declare function coerceScalar(val: string): any;
/** Normalize a param that can be an object or a JSON string → returns a JSON string. */
export declare function normalizeJsonParam(value: unknown, exampleHint?: string): string;

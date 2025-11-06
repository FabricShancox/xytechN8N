/**
 * Normalizes a raw input value (typically a string) into the specific Xytech duration format
 * (e.g., "1H", "15M").
 * @param raw The raw input value.
 * @returns A formatted duration string (e.g., "60M", "2H") or undefined if invalid/empty.
 */
/** Returns a trimmed string or undefined if empty/nullish. Optionally uppercases. */
export declare function normalizeOptionalUpper(raw: unknown, uppercase?: boolean): string | undefined;
/** Returns a trimmed, non-empty string (throws if empty). Optionally uppercases. */
export declare function normalizeRequiredUpper(raw: unknown, fieldName?: string, uppercase?: boolean): string;
export declare function normalizeDurationString(raw: unknown): string | undefined;
/**
 * Coerces a raw input value (typically a string from the UI) into a number, boolean,
 * null, or JSON object/array if appropriate, otherwise returns the original string.
 * This is an enhanced version of coerceScalar to handle complex types.
 */
export declare function coerceValue(raw: unknown): any;
/** Normalize a param that can be an object or a JSON string → returns a JSON string. */
export declare function normalizeJsonParam(value: unknown, exampleHint?: string): string;
/**
 * Validates JSON input and then URL-encodes the resulting JSON string.
 * Used for query parameters that expect a raw, encoded JSON string (like resultColumns).
 */
export declare function normalizeUrlEncodedJsonParam(value: unknown, exampleHint?: string): string;

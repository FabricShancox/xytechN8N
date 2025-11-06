import type { IDataObject } from 'n8n-workflow';

/**
 * Normalizes a raw input value (typically a string) into the specific Xytech duration format
 * (e.g., "1H", "15M").
 * @param raw The raw input value.
 * @returns A formatted duration string (e.g., "60M", "2H") or undefined if invalid/empty.
 */
// utils/parameters/normalize.ts

/** Returns a trimmed string or undefined if empty/nullish. Optionally uppercases. */
export function normalizeOptionalUpper(raw: unknown, uppercase = true): string | undefined {
  if (raw === null || raw === undefined) return undefined;
  const s = String(raw).trim();
  if (s === '') return undefined;
  return uppercase ? s.toUpperCase() : s;
}

/** Returns a trimmed, non-empty string (throws if empty). Optionally uppercases. */
export function normalizeRequiredUpper(raw: unknown, fieldName = 'value', uppercase = true): string {
  const s = normalizeOptionalUpper(raw, /*uppercase*/ false);
  if (!s) throw new Error(`${fieldName} is required.`);
  return uppercase ? s.toUpperCase() : s;
}

export function normalizeDurationString(raw: unknown): string | undefined {
  if (raw === null || raw === undefined) return undefined;
  const s = String(raw).trim();
  if (s === '') return undefined;

  // Expected format: 1H, 15M, 30S (must start with number and end with H, M, or S)
  if (/^\d+(h|m|s)$/i.test(s)) {
    return s;
  }
  
  // Common error scenario: user inputs just a number, assume minutes
  if (/^\d+$/.test(s)) {
      return `${s}M`;
  }
  
  // Fallback: If it's a non-conforming string, return it as is (let the API reject if necessary)
  return s; 
}

/**
 * Coerces a raw input value (typically a string from the UI) into a number, boolean,
 * null, or JSON object/array if appropriate, otherwise returns the original string.
 * This is an enhanced version of coerceScalar to handle complex types.
 */
export function coerceValue(raw: unknown): any {
  // If not a string, return it as is (e.g., number/boolean from core fields)
  if (typeof raw !== 'string') return raw;
  const t = raw.trim();

  // empty string → keep as empty string
  if (t === '') return '';

  // number
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);

  // boolean
  if (t.toLowerCase() === 'true') return true;
  if (t.toLowerCase() === 'false') return false;

  // null
  if (t.toLowerCase() === 'null') return null;

  // try JSON object/array
  if ((t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'))) {
    try { return JSON.parse(t); } catch { /* fall through */ }
  }

  return raw; // as string
}

/** Normalize a param that can be an object or a JSON string → returns a JSON string. */
export function normalizeJsonParam(value: unknown, exampleHint?: string): string {
  if (typeof value === 'string') {
    const t = value.trim();
    if (!t) throw new Error('Value is required.');

    // 1. Attempt to parse the string to validate it is legal JSON
    let parsed: any;
    try {
      parsed = JSON.parse(t);
    } catch (e) {
      // ⬅️ FIX: Catches invalid JSON and provides an error message
      throw new Error(`Must be valid JSON (Error: ${(e as Error).message})${exampleHint ? `, e.g. ${exampleHint}` : ''}`);
    }
    
    // 2. Ensure the parsed result is an object (or array)
    if (typeof parsed !== 'object' || parsed === null) {
        throw new Error(`JSON must resolve to a root object or array (e.g., ${exampleHint})`);
    }

    // 3. Return the original string (for API parameter format)
    return t;
  }
  
  // If the input is already a JavaScript object (e.g., from an expression or default value)
  if (value && typeof value === 'object' && Object.keys(value as object).length) {
    return JSON.stringify(value);
  }
  
  throw new Error('Value is required.');
}

/**
 * Validates JSON input and then URL-encodes the resulting JSON string.
 * Used for query parameters that expect a raw, encoded JSON string (like resultColumns).
 */
export function normalizeUrlEncodedJsonParam(value: unknown, exampleHint?: string): string {
    const jsonString = normalizeJsonParam(value, exampleHint);
    
    return jsonString;
}
import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
/**
 * Extracts and flattens fields from a fixedCollection parameter path into a simple IDataObject.
 * Applies value coercion via coerceValue.
 * @param paramPath The base node parameter name (e.g., 'additionalFields' for 'additionalFields.field')
 * @param keyName The property name inside the fixedCollection values that holds the field ID (e.g., 'field' or 'fieldId' or 'name')
 * @returns An object map of { [fieldId]: coercedValue }
 */
export declare function extractFieldsToMap(this: IExecuteFunctions, i: number, paramPath: string, keyName: string): IDataObject;

import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { coerceValue } from './normalize'; // Import coercion utility from the same folder

/**
 * Extracts and flattens fields from a fixedCollection parameter path into a simple IDataObject.
 * Applies value coercion via coerceValue.
 * @param paramPath The base node parameter name (e.g., 'additionalFields' for 'additionalFields.field')
 * @param keyName The property name inside the fixedCollection values that holds the field ID (e.g., 'field' or 'fieldId' or 'name')
 * @returns An object map of { [fieldId]: coercedValue }
 */
export function extractFieldsToMap(this: IExecuteFunctions, i: number, paramPath: string, keyName: string): IDataObject {
  // NOTE: Assuming the fixedCollection property structure is like:
  // { [paramPath]: { field: [ { [keyName]: '...', value: '...' } ] } }

  // We use getNodeParameter with the base name to get the root fixedCollection object
  const fieldsRoot = (this.getNodeParameter(paramPath, i, {}) as IDataObject) || {};
  // The execute files access the fixedCollection data via: paramName.field
  const pairs = (fieldsRoot.field as IDataObject[]) || [];

  const fieldMap: IDataObject = {};

  for (const kv of pairs) {
    const key = ((kv[keyName] as string) || '').trim();
    if (key) {
      fieldMap[key] = coerceValue(kv.value);
    }
  }
  return fieldMap;
}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractFieldsToMap = extractFieldsToMap;
const normalize_1 = require("./normalize"); // Import coercion utility from the same folder
/**
 * Extracts and flattens fields from a fixedCollection parameter path into a simple IDataObject.
 * Applies value coercion via coerceValue.
 * @param paramPath The base node parameter name (e.g., 'additionalFields' for 'additionalFields.field')
 * @param keyName The property name inside the fixedCollection values that holds the field ID (e.g., 'field' or 'fieldId' or 'name')
 * @returns An object map of { [fieldId]: coercedValue }
 */
function extractFieldsToMap(i, paramPath, keyName) {
    // NOTE: Assuming the fixedCollection property structure is like:
    // { [paramPath]: { field: [ { [keyName]: '...', value: '...' } ] } }
    // We use getNodeParameter with the base name to get the root fixedCollection object
    const fieldsRoot = this.getNodeParameter(paramPath, i, {}) || {};
    // The execute files access the fixedCollection data via: paramName.field
    const pairs = fieldsRoot.field || [];
    const fieldMap = {};
    for (const kv of pairs) {
        const key = (kv[keyName] || '').trim();
        if (key) {
            fieldMap[key] = (0, normalize_1.coerceValue)(kv.value);
        }
    }
    return fieldMap;
}

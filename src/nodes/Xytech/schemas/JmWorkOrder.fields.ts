// src/nodes/Xytech/schemas/JmWorkOrder.fields.ts
import JmWorkOrderSpec from '../../../../api-specs/AllSwaggerJson/JmWorkOrder_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory'; // ⬅️ NEW IMPORT

// The Resource Key used in the OpenAPI spec for Work Orders
const RESOURCE_KEY = 'jm_work_order';
// Fields used for heuristic fallback
const FALLBACK_FIELDS = ['wo_no_seq', 'wo_desc', 'wo_type_no'];
// Path for the POST operation
const POST_PATH = '/JmWorkOrder';

// 1. Create the schema utilities using the factory
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(JmWorkOrderSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);


// 2. Export the utilities under the final names
export const jmWorkOrderFields = resourceFields;
export const jmWorkOrderFieldsCsv = fieldsCsv;
export const jmWorkOrderSchemaObject = schemaObject;
export const jmWorkOrderSchemaProperties = schemaProperties;

export function getJmWorkOrderFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const jmWorkOrderFieldOptions = fieldOptions;

// Debugging output (optional; comment out if noisy)
// console.log('[JmWorkOrder.fields] Field count:', jmWorkOrderFields.length, 'First few:', jmWorkOrderFields.slice(0, 10));
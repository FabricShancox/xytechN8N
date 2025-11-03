// src/nodes/Xytech/schemas/TcEmployee.fields.ts
import TcEmployeeSpec from '../../../../api-specs/AllSwaggerJson/TcEmployee_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * TcEmployee (v2)
 * POST /TcEmployee → components.schemas.tc_employee
 * Resource key inside the spec: "tc_employee"
 */

const POST_PATH = '/TcEmployee';
const RESOURCE_KEY = 'tc_employee';

// Heuristic fallback fields (safe/common identifiers in this schema)
const FALLBACK_FIELDS = [
  'list_id',
  'external_key',
  'department',
  'division_no',
  'tc_location_no',
];

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(TcEmployeeSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const tcEmployeeFields = resourceFields;
export const tcEmployeeFieldsCsv = fieldsCsv;
export const tcEmployeeSchemaObject = schemaObject;
export const tcEmployeeSchemaProperties = schemaProperties;

export function getTcEmployeeFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

// Options (name/value) list for dropdowns
export const tcEmployeeFieldOptions = fieldOptions;

// Debug (optional)
if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console
  console.log(
    '[TcEmployee.fields] Field count:',
    tcEmployeeFields.length,
    'First few:',
    tcEmployeeFields.slice(0, 10),
  );
}
// src/nodes/Xytech/schemas/SchGroup.fields.ts
import SchGroupSpec from '../../../../api-specs/AllSwaggerJson/SchGroup_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

// The Resource Key used in the OpenAPI spec for Scheduling Groups
const RESOURCE_KEY = 'sch_group';

// Heuristic fallback fields (safe keys called out in the spec descriptions)
const FALLBACK_FIELDS = ['group_code', 'group_desc', 'external_key'];

// Path for the POST operation
const POST_PATH = '/SchGroup';

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(SchGroupSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const schGroupFields = resourceFields;
export const schGroupFieldsCsv = fieldsCsv;
export const schGroupSchemaObject = schemaObject;
export const schGroupSchemaProperties = schemaProperties;

export function getSchGroupFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const schGroupFieldOptions = fieldOptions;

// Debug (optional)
// console.log(
//   '[SchGroup.fields] Field count:',
//   schGroupFields.length,
//   'First few:',
//   schGroupFields.slice(0, 10),
// );
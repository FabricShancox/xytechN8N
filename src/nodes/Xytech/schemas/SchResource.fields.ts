// src/nodes/Xytech/schemas/SchResource.fields.ts
import SchResourceSpec from '../../../../api-specs/AllSwaggerJson/SchResource_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

// The Resource Key used in the OpenAPI spec for Scheduling Resources
const RESOURCE_KEY = 'sch_resource';

// Heuristic fallback fields (safe keys called out in the spec descriptions)
const FALLBACK_FIELDS = ['resource_code', 'resource_desc', 'external_key'];

// Path for the POST operation
const POST_PATH = '/SchResource';

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(SchResourceSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const schResourceFields = resourceFields;
export const schResourceFieldsCsv = fieldsCsv;
export const schResourceSchemaObject = schemaObject;
export const schResourceSchemaProperties = schemaProperties;

export function getSchResourceFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const schResourceFieldOptions = fieldOptions;

// Debug (optional)
// console.log(
//   '[SchResource.fields] Field count:',
//   schResourceFields.length,
//   'First few:',
//   schResourceFields.slice(0, 10),
// );
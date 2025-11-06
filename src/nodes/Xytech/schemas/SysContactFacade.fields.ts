// src/nodes/Xytech/schemas/SysContactFacade.fields.ts
import SysContactFacadeSpec from '../../../../api-specs/AllSwaggerJson/SysContactFacade_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * SysContactFacade (v2)
 * POST /SysContactFacade → components.schemas.sys_phone_list
 * Resource key inside the spec: "sys_phone_list"
 */

// Path for the POST operation in the spec
const POST_PATH = '/SysContactFacade';

// Resource key used throughout the schema object
const RESOURCE_KEY = 'sys_phone_list';

// Heuristic fallback fields (safe/common identifiers in this schema)
const FALLBACK_FIELDS = [
  'list_id',        // object with list_id / external_key, etc.
  'external_key',
];

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(SysContactFacadeSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const sysContactFields = resourceFields;
export const sysContactFieldsCsv = fieldsCsv;
export const sysContactSchemaObject = schemaObject;
export const sysContactSchemaProperties = schemaProperties;

export function getSysContactFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const sysContactFieldOptions = fieldOptions;

// Debug (optional)
// if (process.env.NODE_ENV === 'development') {
//   // eslint-disable-next-line no-console
//   console.log(
//     '[SysContactFacade.fields] Field count:',
//     sysContactFields.length,
//     'First few:',
//     sysContactFields.slice(0, 10),
//   );
// }
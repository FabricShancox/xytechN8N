import SysAddressSpec from '../../../../api-specs/AllSwaggerJson/SysAddress_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * SysAddress (v2)
 * POST /SysAddress → components.schemas.sys_phone_list
 * Resource key inside the spec: "sys_phone_list"
 *
 * Ref: POST /SysAddress (resource sys_phone_list)
 */

// Path for the POST operation in the spec
const POST_PATH = '/SysAddress';

// Resource key used throughout the schema object
const RESOURCE_KEY = 'sys_phone_list';

// Heuristic fallback fields (safe/common identifiers in this schema)
const FALLBACK_FIELDS = ['list_id', 'external_key'];

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions: fieldOptionsFn, // function returned by factory
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(SysAddressSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const sysAddressFields = resourceFields;
export const sysAddressFieldsCsv = fieldsCsv;
export const sysAddressSchemaObject = schemaObject;
export const sysAddressSchemaProperties = schemaProperties;

/** Function form (recommended for params that expect a factory) */
export const sysAddressFieldOptionsFn = fieldOptionsFn;
/** Materialized array form (if your caller wants a plain array) */
export const sysAddressFieldOptions = fieldOptionsFn();

export function getSysAddressFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

// // Debug (optional)
// if (process.env.NODE_ENV === 'development') {
//   // eslint-disable-next-line no-console
//   console.log(
//     '[SysAddress.fields] Field count:',
//     sysAddressFields.length,
//     'First few:',
//     sysAddressFields.slice(0, 10),
//   );
//   // eslint-disable-next-line no-console
//   console.log('[SysAddress.fields] options count:', sysAddressFieldOptions.length);
// }
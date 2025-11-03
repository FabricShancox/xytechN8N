// src/nodes/Xytech/schemas/SysUser.fields.ts
import SysUserSpec from '../../../../api-specs/AllSwaggerJson/SysUser_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * SysUser (v2)
 * POST /SysUser → components.schemas.sys_user
 * Resource key inside the spec: "sys_user"
 */

const POST_PATH = '/SysUser';
const RESOURCE_KEY = 'sys_user';

// Heuristic fallback fields (stable identifiers commonly present on sys_user)
const FALLBACK_FIELDS = [
  'list_id',       // object w/ list_id/external_key, etc.
  'user_id',
  'long_user_id',
  'external_key'
];

// Build schema-derived utilities
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(SysUserSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);

// Re-exports for node params / executors
export const sysUserFields = resourceFields;
export const sysUserFieldsCsv = fieldsCsv;
export const sysUserSchemaObject = schemaObject;
export const sysUserSchemaProperties = schemaProperties;

export function getSysUserFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

// Depending on your factory, this may be a function or a materialized array.
// Keep the same export name you used elsewhere for consistency.
export const sysUserFieldOptions = fieldOptions;

// Debug (optional)
if (process.env.NODE_ENV === 'development') {
  // eslint-disable-next-line no-console
  console.log(
    '[SysUser.fields] Field count:',
    sysUserFields.length,
    'First few:',
    sysUserFields.slice(0, 10),
  );
}
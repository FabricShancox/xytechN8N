// src/nodes/Xytech/schemas/JmWoTransaction.fields.ts
import SchRosterTimeOffSpec from '../../../../api-specs/AllSwaggerJson/SchRosterTimeOff_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * Resource key is the schema object name in the OpenAPI spec:
 * components.schemas.jm_wo_transaction
 */
const RESOURCE_KEY = 'jm_wo_transaction';

/**
 * Heuristic fallback fields:
 * - prefer identifiers/commonly-filtered columns that actually exist on jm_wo_transaction
 *   in the SchRosterTimeOff spec.
 */
const FALLBACK_FIELDS = [
  'trx_no',          // main key via keyName/keyValue
  'custom_1',
  'external_key',
  'resource_code',
  'trx_begin_dt',
  'trx_end_dt',
];

/**
 * Endpoints (per SchRosterTimeOff spec)
 * - Create: POST /SchRosterTimeOff
 * - Record ops use: /SchRosterTimeOff/{keyName_jm_wo_transaction}={keyValue_jm_wo_transaction}
 */
export const POST_PATH_CREATE_SPEC = '/SchRosterTimeOff';
export const POST_PATH_CREATE_ACTUAL = '/SchRosterTimeOff';

const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(
  SchRosterTimeOffSpec,
  RESOURCE_KEY,
  FALLBACK_FIELDS,
  POST_PATH_CREATE_ACTUAL,
);

// Re-exports for node params / executors
export const schRosterTimeOffFields = resourceFields;
export const schRosterTimeOffFieldsCsv = fieldsCsv;
export const schRosterTimeOffSchemaObject = schemaObject;
export const schRosterTimeOffSchemaProperties = schemaProperties;

export function getJmWoTransactionFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const schRosterTimeOffFieldOptions = fieldOptions;

// Optional debug
// console.log('[JmWoTransaction.fields] count:', schRosterTimeOffFields.length, schRosterTimeOffFields.slice(0, 12));
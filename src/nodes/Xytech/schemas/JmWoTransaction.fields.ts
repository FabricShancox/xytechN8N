// src/nodes/Xytech/schemas/JmWoTransaction.fields.ts
import JmWoTransactionSpec from '../../../../api-specs/AllSwaggerJson/JmWoTransaction_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * Resource key is the schema object name in the OpenAPI spec:
 * components.schemas.jm_wo_transaction
 */
const RESOURCE_KEY = 'jm_wo_transaction';

/**
 * Heuristic fallback fields:
 * - include the main identifier(s) and the columns you’re most likely to select
 *   when trimming payloads or building quick UIs.
 */
const FALLBACK_FIELDS = [
  'trx_no',
  'wo_no_seq',
  'external_key',
];

/**
 * Endpoints
 * Spec shows a base POST at /JmWoTransaction, but your deployment uses:
 *   /JmWoTransaction/wo_no_seq={wo_no_seq}/jm_wo_transaction
 * Expose both so callers can pick via transport options or node params.
 */
export const POST_PATH_CREATE_SPEC = '/JmWoTransaction';
export const POST_PATH_CREATE_ACTUAL = '/JmWoTransaction/wo_no_seq={wo_no_seq}/jm_wo_transaction';

/**
 * Build schema-derived utilities (fields list, CSV, options, raw schema, etc.)
 */
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(
  JmWoTransactionSpec,
  RESOURCE_KEY,
  FALLBACK_FIELDS,
  POST_PATH_CREATE_ACTUAL, // prefer your actual POST path for create
);

// Re-exports for node params / executors
export const jmWoTransactionFields = resourceFields;
export const jmWoTransactionFieldsCsv = fieldsCsv;
export const jmWoTransactionSchemaObject = schemaObject;
export const jmWoTransactionSchemaProperties = schemaProperties;

export function getJmWoTransactionFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const jmWoTransactionFieldOptions = fieldOptions;

// Optional debug (comment out in production)
// console.log(
//   '[JmWoTransaction.fields] Field count:',
//   jmWoTransactionFields.length,
//   'Sample:',
//   jmWoTransactionFields.slice(0, 12),
// );
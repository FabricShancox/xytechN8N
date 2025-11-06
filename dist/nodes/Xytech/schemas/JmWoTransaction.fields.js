"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionFieldOptions = exports.jmWoTransactionSchemaProperties = exports.jmWoTransactionSchemaObject = exports.jmWoTransactionFieldsCsv = exports.jmWoTransactionFields = exports.POST_PATH_CREATE_ACTUAL = exports.POST_PATH_CREATE_SPEC = void 0;
exports.getJmWoTransactionFieldInfo = getJmWoTransactionFieldInfo;
// src/nodes/Xytech/schemas/JmWoTransaction.fields.ts
const JmWoTransaction_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/JmWoTransaction_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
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
exports.POST_PATH_CREATE_SPEC = '/JmWoTransaction';
exports.POST_PATH_CREATE_ACTUAL = '/JmWoTransaction/wo_no_seq={wo_no_seq}/jm_wo_transaction';
/**
 * Build schema-derived utilities (fields list, CSV, options, raw schema, etc.)
 */
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(JmWoTransaction_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, exports.POST_PATH_CREATE_ACTUAL);
// Re-exports for node params / executors
exports.jmWoTransactionFields = resourceFields;
exports.jmWoTransactionFieldsCsv = fieldsCsv;
exports.jmWoTransactionSchemaObject = schemaObject;
exports.jmWoTransactionSchemaProperties = schemaProperties;
function getJmWoTransactionFieldInfo(field) {
    return schemaProperties[field];
}
exports.jmWoTransactionFieldOptions = fieldOptions;
// Optional debug (comment out in production)
// console.log(
//   '[JmWoTransaction.fields] Field count:',
//   jmWoTransactionFields.length,
//   'Sample:',
//   jmWoTransactionFields.slice(0, 12),
// );

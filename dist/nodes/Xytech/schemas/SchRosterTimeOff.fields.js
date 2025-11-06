"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schRosterTimeOffFieldOptions = exports.schRosterTimeOffSchemaProperties = exports.schRosterTimeOffSchemaObject = exports.schRosterTimeOffFieldsCsv = exports.schRosterTimeOffFields = exports.POST_PATH_CREATE_ACTUAL = exports.POST_PATH_CREATE_SPEC = void 0;
exports.getJmWoTransactionFieldInfo = getJmWoTransactionFieldInfo;
// src/nodes/Xytech/schemas/JmWoTransaction.fields.ts
const SchRosterTimeOff_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SchRosterTimeOff_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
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
    'trx_no', // main key via keyName/keyValue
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
exports.POST_PATH_CREATE_SPEC = '/SchRosterTimeOff';
exports.POST_PATH_CREATE_ACTUAL = '/SchRosterTimeOff';
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SchRosterTimeOff_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, exports.POST_PATH_CREATE_ACTUAL);
// Re-exports for node params / executors
exports.schRosterTimeOffFields = resourceFields;
exports.schRosterTimeOffFieldsCsv = fieldsCsv;
exports.schRosterTimeOffSchemaObject = schemaObject;
exports.schRosterTimeOffSchemaProperties = schemaProperties;
function getJmWoTransactionFieldInfo(field) {
    return schemaProperties[field];
}
exports.schRosterTimeOffFieldOptions = fieldOptions;
// Optional debug
// console.log('[JmWoTransaction.fields] count:', schRosterTimeOffFields.length, schRosterTimeOffFields.slice(0, 12));

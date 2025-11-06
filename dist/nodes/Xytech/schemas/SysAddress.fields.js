"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysAddressFieldOptions = exports.sysAddressFieldOptionsFn = exports.sysAddressSchemaProperties = exports.sysAddressSchemaObject = exports.sysAddressFieldsCsv = exports.sysAddressFields = void 0;
exports.getSysAddressFieldInfo = getSysAddressFieldInfo;
const SysAddress_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SysAddress_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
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
const { resourceFields, fieldsCsv, fieldOptions: fieldOptionsFn, // function returned by factory
schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SysAddress_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.sysAddressFields = resourceFields;
exports.sysAddressFieldsCsv = fieldsCsv;
exports.sysAddressSchemaObject = schemaObject;
exports.sysAddressSchemaProperties = schemaProperties;
/** Function form (recommended for params that expect a factory) */
exports.sysAddressFieldOptionsFn = fieldOptionsFn;
/** Materialized array form (if your caller wants a plain array) */
exports.sysAddressFieldOptions = fieldOptionsFn();
function getSysAddressFieldInfo(field) {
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

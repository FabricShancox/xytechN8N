"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysContactFieldOptions = exports.sysContactSchemaProperties = exports.sysContactSchemaObject = exports.sysContactFieldsCsv = exports.sysContactFields = void 0;
exports.getSysContactFieldInfo = getSysContactFieldInfo;
// src/nodes/Xytech/schemas/SysContactFacade.fields.ts
const SysContactFacade_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SysContactFacade_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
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
    'list_id', // object with list_id / external_key, etc.
    'external_key',
];
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SysContactFacade_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.sysContactFields = resourceFields;
exports.sysContactFieldsCsv = fieldsCsv;
exports.sysContactSchemaObject = schemaObject;
exports.sysContactSchemaProperties = schemaProperties;
function getSysContactFieldInfo(field) {
    return schemaProperties[field];
}
exports.sysContactFieldOptions = fieldOptions;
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

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sysUserFieldOptions = exports.sysUserSchemaProperties = exports.sysUserSchemaObject = exports.sysUserFieldsCsv = exports.sysUserFields = void 0;
exports.getSysUserFieldInfo = getSysUserFieldInfo;
// src/nodes/Xytech/schemas/SysUser.fields.ts
const SysUser_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SysUser_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
/**
 * SysUser (v2)
 * POST /SysUser → components.schemas.sys_user
 * Resource key inside the spec: "sys_user"
 */
const POST_PATH = '/SysUser';
const RESOURCE_KEY = 'sys_user';
// Heuristic fallback fields (stable identifiers commonly present on sys_user)
const FALLBACK_FIELDS = [
    'list_id', // object w/ list_id/external_key, etc.
    'user_id',
    'long_user_id',
    'external_key'
];
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SysUser_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.sysUserFields = resourceFields;
exports.sysUserFieldsCsv = fieldsCsv;
exports.sysUserSchemaObject = schemaObject;
exports.sysUserSchemaProperties = schemaProperties;
function getSysUserFieldInfo(field) {
    return schemaProperties[field];
}
// Depending on your factory, this may be a function or a materialized array.
// Keep the same export name you used elsewhere for consistency.
exports.sysUserFieldOptions = fieldOptions;
// Debug (optional)
if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('[SysUser.fields] Field count:', exports.sysUserFields.length, 'First few:', exports.sysUserFields.slice(0, 10));
}

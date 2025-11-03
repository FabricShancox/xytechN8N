"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tcEmployeeFieldOptions = exports.tcEmployeeSchemaProperties = exports.tcEmployeeSchemaObject = exports.tcEmployeeFieldsCsv = exports.tcEmployeeFields = void 0;
exports.getTcEmployeeFieldInfo = getTcEmployeeFieldInfo;
// src/nodes/Xytech/schemas/TcEmployee.fields.ts
const TcEmployee_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/TcEmployee_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
/**
 * TcEmployee (v2)
 * POST /TcEmployee → components.schemas.tc_employee
 * Resource key inside the spec: "tc_employee"
 */
const POST_PATH = '/TcEmployee';
const RESOURCE_KEY = 'tc_employee';
// Heuristic fallback fields (safe/common identifiers in this schema)
const FALLBACK_FIELDS = [
    'list_id',
    'external_key',
    'department',
    'division_no',
    'tc_location_no',
];
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(TcEmployee_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.tcEmployeeFields = resourceFields;
exports.tcEmployeeFieldsCsv = fieldsCsv;
exports.tcEmployeeSchemaObject = schemaObject;
exports.tcEmployeeSchemaProperties = schemaProperties;
function getTcEmployeeFieldInfo(field) {
    return schemaProperties[field];
}
// Options (name/value) list for dropdowns
exports.tcEmployeeFieldOptions = fieldOptions;
// Debug (optional)
if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.log('[TcEmployee.fields] Field count:', exports.tcEmployeeFields.length, 'First few:', exports.tcEmployeeFields.slice(0, 10));
}

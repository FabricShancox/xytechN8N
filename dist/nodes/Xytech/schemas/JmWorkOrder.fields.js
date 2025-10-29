"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWorkOrderFieldOptions = exports.jmWorkOrderSchemaProperties = exports.jmWorkOrderSchemaObject = exports.jmWorkOrderFieldsCsv = exports.jmWorkOrderFields = void 0;
exports.getJmWorkOrderFieldInfo = getJmWorkOrderFieldInfo;
// src/nodes/Xytech/schemas/JmWorkOrder.fields.ts
const JmWorkOrder_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/JmWorkOrder_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory"); // ⬅️ NEW IMPORT
// The Resource Key used in the OpenAPI spec for Work Orders
const RESOURCE_KEY = 'jm_work_order';
// Fields used for heuristic fallback
const FALLBACK_FIELDS = ['wo_no_seq', 'wo_desc', 'wo_type_no'];
// Path for the POST operation
const POST_PATH = '/JmWorkOrder';
// 1. Create the schema utilities using the factory
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(JmWorkOrder_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// 2. Export the utilities under the final names
exports.jmWorkOrderFields = resourceFields;
exports.jmWorkOrderFieldsCsv = fieldsCsv;
exports.jmWorkOrderSchemaObject = schemaObject;
exports.jmWorkOrderSchemaProperties = schemaProperties;
function getJmWorkOrderFieldInfo(field) {
    return schemaProperties[field];
}
exports.jmWorkOrderFieldOptions = fieldOptions;
// Debugging output (optional; comment out if noisy)
console.log('[JmWorkOrder.fields] Field count:', exports.jmWorkOrderFields.length, 'First few:', exports.jmWorkOrderFields.slice(0, 10));

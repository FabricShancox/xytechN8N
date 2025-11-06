"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schResourceFieldOptions = exports.schResourceSchemaProperties = exports.schResourceSchemaObject = exports.schResourceFieldsCsv = exports.schResourceFields = void 0;
exports.getSchResourceFieldInfo = getSchResourceFieldInfo;
// src/nodes/Xytech/schemas/SchResource.fields.ts
const SchResource_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SchResource_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
// The Resource Key used in the OpenAPI spec for Scheduling Resources
const RESOURCE_KEY = 'sch_resource';
// Heuristic fallback fields (safe keys called out in the spec descriptions)
const FALLBACK_FIELDS = ['resource_code', 'resource_desc', 'external_key'];
// Path for the POST operation
const POST_PATH = '/SchResource';
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SchResource_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.schResourceFields = resourceFields;
exports.schResourceFieldsCsv = fieldsCsv;
exports.schResourceSchemaObject = schemaObject;
exports.schResourceSchemaProperties = schemaProperties;
function getSchResourceFieldInfo(field) {
    return schemaProperties[field];
}
exports.schResourceFieldOptions = fieldOptions;
// Debug (optional)
// console.log(
//   '[SchResource.fields] Field count:',
//   schResourceFields.length,
//   'First few:',
//   schResourceFields.slice(0, 10),
// );

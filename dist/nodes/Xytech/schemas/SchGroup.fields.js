"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.schGroupFieldOptions = exports.schGroupSchemaProperties = exports.schGroupSchemaObject = exports.schGroupFieldsCsv = exports.schGroupFields = void 0;
exports.getSchGroupFieldInfo = getSchGroupFieldInfo;
// src/nodes/Xytech/schemas/SchGroup.fields.ts
const SchGroup_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/SchGroup_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
// The Resource Key used in the OpenAPI spec for Scheduling Groups
const RESOURCE_KEY = 'sch_group';
// Heuristic fallback fields (safe keys called out in the spec descriptions)
const FALLBACK_FIELDS = ['group_code', 'group_desc', 'external_key'];
// Path for the POST operation
const POST_PATH = '/SchGroup';
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(SchGroup_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.schGroupFields = resourceFields;
exports.schGroupFieldsCsv = fieldsCsv;
exports.schGroupSchemaObject = schemaObject;
exports.schGroupSchemaProperties = schemaProperties;
function getSchGroupFieldInfo(field) {
    return schemaProperties[field];
}
exports.schGroupFieldOptions = fieldOptions;
// Debug (optional)
// console.log(
//   '[SchGroup.fields] Field count:',
//   schGroupFields.length,
//   'First few:',
//   schGroupFields.slice(0, 10),
// );

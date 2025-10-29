"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmJobFieldOptions = exports.jmJobSchemaProperties = exports.jmJobSchemaObject = exports.jmJobFieldsCsv = exports.jmJobFields = void 0;
exports.getJmJobFieldInfo = getJmJobFieldInfo;
// src/nodes/Xytech/schemas/JmJob.fields.ts
const JmJob_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/JmJob_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory"); // ⬅️ NEW IMPORT
// The Resource Key used in the OpenAPI spec for Jobs
const RESOURCE_KEY = 'jm_job';
// Fields used for heuristic fallback
const FALLBACK_FIELDS = ['job_no', 'job_desc', 'status_code'];
// Path for the POST operation
const POST_PATH = '/JmJob';
// 1. Create the schema utilities using the factory
const { resourceFields, fieldsCsv, fieldOptions, schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(JmJob_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// 2. Export the utilities under the original names for backward compatibility
exports.jmJobFields = resourceFields;
exports.jmJobFieldsCsv = fieldsCsv;
exports.jmJobSchemaObject = schemaObject;
exports.jmJobSchemaProperties = schemaProperties;
function getJmJobFieldInfo(field) {
    return schemaProperties[field];
}
exports.jmJobFieldOptions = fieldOptions;
// Debugging output (optional; comment out if noisy)
console.log('[JmJob.fields] Field count:', exports.jmJobFields.length, 'First few:', exports.jmJobFields.slice(0, 10));

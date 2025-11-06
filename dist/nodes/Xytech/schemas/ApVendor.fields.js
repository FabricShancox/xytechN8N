"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apVendorFieldOptions = exports.apVendorFieldOptionsFn = exports.apVendorSchemaProperties = exports.apVendorSchemaObject = exports.apVendorFieldsCsv = exports.apVendorFields = void 0;
exports.getApVendorFieldInfo = getApVendorFieldInfo;
const ApVendor_v2_json_1 = __importDefault(require("../../../../api-specs/AllSwaggerJson/ApVendor_v2.json"));
const schemaFactory_1 = require("../utils/schemaFactory");
/**
 * ApVendor (v2)
 * POST /ApVendor → components.schemas.ap_vendor
 * Resource key inside the spec: "ap_vendor"
 *
 * Ref: POST /ApVendor (resource ap_vendor)
 */
// Path for the POST operation in the spec
const POST_PATH = '/ApVendor';
// Resource key used throughout the schema object
const RESOURCE_KEY = 'ap_vendor';
// Heuristic fallback fields (stable identifiers for AP Vendor)
const FALLBACK_FIELDS = [
    'vend_id', // main key object contains vend_id/external_key
    'term_no',
    'ap_account_no',
];
// Build schema-derived utilities
const { resourceFields, fieldsCsv, fieldOptions: fieldOptionsFn, // function returned by factory
schemaObject, schemaProperties, } = (0, schemaFactory_1.createResourceSchemaUtils)(ApVendor_v2_json_1.default, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);
// Re-exports for node params / executors
exports.apVendorFields = resourceFields;
exports.apVendorFieldsCsv = fieldsCsv;
exports.apVendorSchemaObject = schemaObject;
exports.apVendorSchemaProperties = schemaProperties;
/** Function form (recommended for params that expect a factory) */
exports.apVendorFieldOptionsFn = fieldOptionsFn;
/** Materialized array form (if your caller wants a plain array) */
exports.apVendorFieldOptions = fieldOptionsFn();
function getApVendorFieldInfo(field) {
    return schemaProperties[field];
}
// // Debug (optional)
// if (process.env.NODE_ENV === 'development') {
//   // eslint-disable-next-line no-console
//   console.log(
//     '[ApVendor.fields] Field count:',
//     apVendorFields.length,
//     'First few:',
//     apVendorFields.slice(0, 10),
//   );
//   // eslint-disable-next-line no-console
//   console.log('[ApVendor.fields] options count:', apVendorFieldOptions.length);
// }

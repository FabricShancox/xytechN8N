// src/nodes/Xytech/schemas/JmJob.fields.ts
import JmJobSpec from '../../../../api-specs/AllSwaggerJson/JmJob_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory'; // ⬅️ NEW IMPORT

// The Resource Key used in the OpenAPI spec for Jobs
const RESOURCE_KEY = 'jm_job';
// Fields used for heuristic fallback
const FALLBACK_FIELDS = ['job_no', 'job_desc', 'status_code'];
// Path for the POST operation
const POST_PATH = '/JmJob';

// 1. Create the schema utilities using the factory
const {
  resourceFields,
  fieldsCsv,
  fieldOptions,
  schemaObject,
  schemaProperties,
} = createResourceSchemaUtils(JmJobSpec, RESOURCE_KEY, FALLBACK_FIELDS, POST_PATH);


// 2. Export the utilities under the original names for backward compatibility
export const jmJobFields = resourceFields;
export const jmJobFieldsCsv = fieldsCsv;
export const jmJobSchemaObject = schemaObject;
export const jmJobSchemaProperties = schemaProperties;

export function getJmJobFieldInfo(field: string): any | undefined {
  return schemaProperties[field];
}

export const jmJobFieldOptions = fieldOptions;

// Debugging output (optional; comment out if noisy)
// console.log('[JmJob.fields] Field count:', jmJobFields.length, 'First few:', jmJobFields.slice(0, 10));
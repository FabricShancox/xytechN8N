import type { IDataObject } from 'n8n-workflow';
/**
 * Builds Xytech-compatible sort parameter.
 * Expected querystring form: sort=["job_desc desc","job_no desc"]
 *
 * Supports both:
 *  - legacy: { sort: { by: [ { expr: "job_desc desc" }, ... ] } }
 *  - structured: { sort: { by: [ { field: "job_desc", direction: "desc" }, ... ] } }
 */
export declare function applySort(gp: IDataObject, qs: IDataObject): void;

import type { IExecuteFunctions } from 'n8n-workflow';
/**
 * Build resultColumns for Get Record: { "[resourceKey]": [ ... ], "<sub>": [ ... ] }
 * @param resourceKey The resource wrapper key, e.g., 'jm_job' or 'jm_work_order'.
 * @param validFields A Set of valid field names for the current resource's schema.
 */
export declare function buildResultColumnsRecord(this: IExecuteFunctions, i: number, resourceKey: string, validFields: Set<string>, paramPrefix?: string): string | undefined;
/**
 * Build resultColumns for Get List: { "L": [ ... ] }
 * @param resourceKey The resource wrapper key (not used in payload, but included for consistency).
 * @param validFields A Set of valid field names for the current resource's schema.
 */
export declare function buildResultColumnsList(this: IExecuteFunctions, i: number, resourceKey: string, validFields: Set<string>, paramPrefix?: string): string | undefined;

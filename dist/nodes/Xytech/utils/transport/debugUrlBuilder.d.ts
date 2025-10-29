import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
/**
 * Helper to stringify IDataObject query parameter values for URL building,
 * ensuring complex values (like JSON objects for 'query' or 'sort') are preserved as strings.
 */
export declare function qsToStringRecord(qs?: IDataObject): Record<string, string>;
/**
 * Builds the complete, readable URL path for debugging/logging.
 * @param endpoint The API path (e.g., '/JmJob/job_no=123').
 * @param qs The remaining query string parameters (non-encoded).
 */
export declare function getFullDebugUrl(this: IExecuteFunctions, endpoint: string, qs: IDataObject): Promise<string>;

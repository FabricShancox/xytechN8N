import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
export declare function buildResultColumnsRecord(this: IExecuteFunctions, i: number, resourceKey: string, validFields: Set<string>, paramPrefix: string): string | undefined;
export declare function buildResultColumnsList(this: IExecuteFunctions, i: number, _resourceKey: string, // not used for list
validFields: Set<string>, paramPrefix: string): string | undefined;
interface ProcessedResult {
    rc: string | undefined;
    rcParamName: string;
    debugMeta: IDataObject;
}
/**
 * Returns RAW JSON `rc` (or undefined), a single param name to use, and debug meta.
 * - Reads from `${paramGroupName}.*` first, then falls back to top-level.
 * - Builder returns RAW JSON.
 * - Custom accepts URL-encoded or raw JSON, or an object; returns RAW JSON.
 * - NO URL encoding here. Let the HTTP layer do it via `qs`.
 */
export declare function processResultColumns(this: IExecuteFunctions, i: number, paramGroupName: 'getRecordParameters' | 'getListParameters', operationType: 'getRecord' | 'getList', resourceKey: string, validFields: Set<string>): ProcessedResult;
export {};

import type { IDataObject } from 'n8n-workflow';
/** map boolean → include|ignore (default ignore) */
export declare function mapIncludeIgnore(v: unknown): 'include' | 'ignore';
/** Build resultColumns for Get Job (record): { jm_job:[...], ...subtables } */
export declare function buildResultColumnsRecord(gp: IDataObject): string | undefined;
/** Build resultColumns for Get Job List (list): { L:[...] } */
export declare function buildResultColumnsList(gp: IDataObject): string | undefined;
/** Pull Custom Headers & SaveArgument header from collection */
export declare function buildHeaders(gp: IDataObject): IDataObject;
/** Apply custom query params into qs */
export declare function applyCustomParams(gp: IDataObject, qs: IDataObject): void;
/** Build sort (["field dir", ...]) into qs.sort */
export declare function applySort(gp: IDataObject, qs: IDataObject): void;

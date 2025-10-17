import type { IExecuteFunctions } from 'n8n-workflow';
/**
 * Build resultColumns for Get Job (record): { "jm_job": [ ... ], "<sub>": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsSubTables: { table: [{ tableName, columns: { column: [{ field }] } }] } (builder, optional)
 *  - resultColumnsCustom: JSON/string (custom)
 */
export declare function buildResultColumnsRecord(this: IExecuteFunctions, i: number): string | undefined;
/**
 * Build resultColumns for Get Job List: { "L": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsCustom: JSON/string (custom)
 */
export declare function buildResultColumnsList(this: IExecuteFunctions, i: number): string | undefined;

import type { IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { normalizeJsonParam } from './normalize';

/**
 * Build resultColumns for Get Job (record): { "jm_job": [ ... ], "<sub>": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsSubTables: { table: [{ tableName, columns: { column: [{ field }] } }] } (builder, optional)
 *  - resultColumnsCustom: JSON/string (custom)
 */
export function buildResultColumnsRecord(this: IExecuteFunctions, i: number): string | undefined {
  const mode = (this.getNodeParameter('resultColumnsMode', i, 'builder') as string) || 'builder';

  if (mode === 'custom') {
    try {
      const custom = this.getNodeParameter('resultColumnsCustom', i, undefined) as unknown;
      return normalizeJsonParam(custom, '{"jm_job":["job_no","job_desc"]}');
    } catch {
      return undefined;
    }
  }

  // Builder mode
  const rc: IDataObject = {};
  let hasAny = false;

  const LCols = (this.getNodeParameter('resultColumnsL', i, []) as string[]) || [];
  if (Array.isArray(LCols) && LCols.length) {
    rc['jm_job'] = LCols;
    hasAny = true;
  }

  const subRoot = (this.getNodeParameter('resultColumnsSubTables', i, {}) as IDataObject) || {};
  const subTables = ((subRoot.table as IDataObject[]) || []);
  for (const t of subTables) {
    const tableName = ((t.tableName as string) || '').trim();
    if (!tableName) continue;

    const cols = ((t.columns as IDataObject)?.column as IDataObject[]) || [];
    const names = cols.map((c) => ((c.field as string) || '').trim()).filter(Boolean) as string[];
    if (names.length) {
      rc[tableName] = names;
      hasAny = true;
    }
  }

  return hasAny ? JSON.stringify(rc) : undefined;
}

/**
 * Build resultColumns for Get Job List: { "L": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsCustom: JSON/string (custom)
 */
export function buildResultColumnsList(this: IExecuteFunctions, i: number): string | undefined {
  const mode = (this.getNodeParameter('resultColumnsMode', i, 'builder') as string) || 'builder';

  if (mode === 'custom') {
    try {
      const custom = this.getNodeParameter('resultColumnsCustom', i, undefined) as unknown;
      return normalizeJsonParam(custom, '{"L":["job_no","job_desc"]}');
    } catch {
      return undefined;
    }
  }

  // Builder mode
  const cols = (this.getNodeParameter('resultColumnsL', i, []) as string[]) || [];
  if (!Array.isArray(cols) || cols.length === 0) return undefined; // no resultColumns -> full payload
  return JSON.stringify({ L: cols });
}
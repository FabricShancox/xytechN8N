import type { IDataObject } from 'n8n-workflow';

/** map boolean → include|ignore (default ignore) */
export function mapIncludeIgnore(v: unknown): 'include' | 'ignore' {
  return v === true ? 'include' : 'ignore';
}

/** Build resultColumns for Get Job (record): { jm_job:[...], ...subtables } */
export function buildResultColumnsRecord(gp: IDataObject): string | undefined {
  const mode = (gp.resultColumnsMode as string) ?? 'builder';

  if (mode === 'builder') {
    const rc: IDataObject = {};
    let hasAny = false;

    const LCols = (gp.resultColumnsL as string[]) || [];
    if (Array.isArray(LCols) && LCols.length) {
      rc['jm_job'] = LCols;
      hasAny = true;
    }

    const subTables = ((gp.resultColumnsSubTables as IDataObject)?.table as IDataObject[]) || [];
    for (const t of subTables) {
      const tableName = ((t.tableName as string) || '').trim();
      if (!tableName) continue;
      const cols = ((t.columns as IDataObject)?.column as IDataObject[]) || [];
      const names = cols.map(c => ((c.field as string) || '').trim()).filter(Boolean) as string[];
      if (names.length) { rc[tableName] = names; hasAny = true; }
    }

    return hasAny ? JSON.stringify(rc) : undefined;
  }

  // custom mode: accept object or raw string json
  const custom = gp.resultColumnsCustom as unknown;
  if (typeof custom === 'string') {
    const t = custom.trim();
    if (t.startsWith('{') && t.endsWith('}')) return t;
    return undefined;
  } else if (custom && Object.keys(custom as object).length) {
    return JSON.stringify(custom);
  }
  return undefined;
}

/** Build resultColumns for Get Job List (list): { L:[...] } */
export function buildResultColumnsList(gp: IDataObject): string | undefined {
  const mode = (gp.resultColumnsMode as string) ?? 'builder';

  if (mode === 'builder') {
    const LCols = (gp.resultColumnsL as string[]) || [];
    return Array.isArray(LCols) && LCols.length ? JSON.stringify({ L: LCols }) : undefined;
  }

  const custom = gp.resultColumnsCustom as unknown;
  if (typeof custom === 'string') {
    const t = custom.trim();
    if (t.startsWith('{') && t.endsWith('}')) return t;
    return undefined;
  } else if (custom && Object.keys(custom as object).length) {
    return JSON.stringify(custom);
  }
  return undefined;
}

/** Pull Custom Headers & SaveArgument header from collection */
export function buildHeaders(gp: IDataObject): IDataObject {
  const headers: IDataObject = {};
  if (gp.saveArgument && Object.keys(gp.saveArgument as object).length) {
    headers['SaveArgument'] = JSON.stringify(gp.saveArgument);
  }
  const customHeaders = (gp.customHeaders as IDataObject)?.header as IDataObject[] | undefined;
  if (Array.isArray(customHeaders)) {
    for (const h of customHeaders) {
      const k = ((h.key as string) || '').trim();
      const v = (h.val as string) ?? '';
      if (k) headers[k] = v;
    }
  }
  return headers;
}

/** Apply custom query params into qs */
export function applyCustomParams(gp: IDataObject, qs: IDataObject): void {
  const customParams = (gp.customParams as IDataObject)?.param as IDataObject[] | undefined;
  if (Array.isArray(customParams)) {
    for (const p of customParams) {
      const k = ((p.key as string) || '').trim();
      const v = (p.val as string) ?? '';
      if (k) qs[k] = v;
    }
  }
}

/** Build sort (["field dir", ...]) into qs.sort */
export function applySort(gp: IDataObject, qs: IDataObject): void {
  const sortPairs = (gp.sort as IDataObject)?.by as IDataObject[] | undefined;
  if (Array.isArray(sortPairs) && sortPairs.length) {
    const exprs = sortPairs.map(s => (s.expr as string)?.trim()).filter(Boolean) as string[];
    if (exprs.length) qs.sort = JSON.stringify(exprs);
  }
}
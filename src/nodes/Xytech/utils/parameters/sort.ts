import type { IDataObject } from 'n8n-workflow';

export function applySort(gp: IDataObject, qs: IDataObject): void {
  const sortPairs = (gp.sort as IDataObject)?.by as IDataObject[] | undefined;
  if (Array.isArray(sortPairs) && sortPairs.length) {
    const exprs = sortPairs.map(s => (s.expr as string)?.trim()).filter(Boolean) as string[];
    if (exprs.length) qs.sort = JSON.stringify(exprs);
  }
}
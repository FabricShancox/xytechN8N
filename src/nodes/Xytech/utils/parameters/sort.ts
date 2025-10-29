import type { IDataObject } from 'n8n-workflow';

/**
 * Builds Xytech-compatible sort parameter.
 * Expected querystring form: sort=["job_desc desc","job_no desc"]
 * 
 * Supports both:
 *  - legacy: { sort: { by: [ { expr: "job_desc desc" }, ... ] } }
 *  - structured: { sort: { by: [ { field: "job_desc", direction: "desc" }, ... ] } }
 */
export function applySort(gp: IDataObject, qs: IDataObject): void {
  const sortRoot = (gp?.sort as IDataObject) || {};
  const pairs = (sortRoot.by as IDataObject[]) || [];
  if (!Array.isArray(pairs) || pairs.length === 0) {
    delete (qs as any).sort;
    return;
  }

  const parts: string[] = [];

  for (const s of pairs) {
    const expr = (s as IDataObject).expr as string | undefined; // legacy free-text
    const field = ((s as IDataObject).field as string | undefined)?.trim();
    const dirRaw = ((s as IDataObject).direction as string | undefined)?.toLowerCase();
    const dir = dirRaw === 'desc' ? 'desc' : dirRaw === 'asc' ? 'asc' : undefined;

    if (field) {
      // Structured entry wins over expr if present
      parts.push(`${field}${dir === 'desc' ? ' desc' : ''}`);
      continue;
    }

    if (expr && expr.trim()) {
      parts.push(expr.trim());
    }
  }

  // De-dupe while preserving order
  const seen = new Set<string>();
  const finalParts = parts.filter(p => {
    if (seen.has(p)) return false;
    seen.add(p);
    return true;
  });

  if (finalParts.length > 0) {
    // Xytech expects a JSON array string
    qs.sort = JSON.stringify(finalParts);
  } else {
    delete (qs as any).sort;
  }
}
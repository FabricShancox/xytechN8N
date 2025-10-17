import type { IDataObject } from 'n8n-workflow';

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
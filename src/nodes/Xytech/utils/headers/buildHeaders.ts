import type { IDataObject } from 'n8n-workflow';

/** Build headers from SaveArgument + custom header pairs. */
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
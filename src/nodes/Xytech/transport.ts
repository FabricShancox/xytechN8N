import type { IExecuteFunctions, IDataObject, IHttpRequestOptions, IHttpRequestMethods } from 'n8n-workflow';

export function buildHeaders(params: IDataObject = {}): IDataObject {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    // Intentionally do not set a default Content-Type here so callers can override it
  };

  // Merge SaveArgument (if present) into headers
  if ((params as any)?.saveArgument && typeof (params as any).saveArgument === 'object') {
    Object.assign(headers, (params as any).saveArgument as Record<string, string>);
  }

  // Merge customHeaders.fixedCollection -> header[]
  const customHeaders = (((params as any)?.customHeaders?.header) ?? []) as Array<{ key: string; val: string }>;
  for (const h of customHeaders) {
    if (h?.key) headers[h.key] = h.val ?? '';
  }

  return headers as IDataObject;
}

export async function xytechRequest(
  this: IExecuteFunctions,
  method: IHttpRequestMethods,
  path: string,
  body?: IDataObject,
  qs?: IDataObject,
  timeout = 60000,
  headers?: IDataObject,
) {
  const creds = await this.getCredentials('xytechApi');
  const { baseUrl, username, password } = creds as unknown as { baseUrl: string; username: string; password: string };

  const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;

  // Merge headers: provide a sane default Accept and respect caller overrides (esp. Content-Type)
  const defaultHeaders: Record<string, string> = {
    Accept: 'application/json',
  };
  const finalHeaders: Record<string, string> = { ...defaultHeaders, ...(headers as Record<string, string> ?? {}) };

  const options: IHttpRequestOptions = {
    method,
    url,
    body,
    qs,
    json: true,
    auth: { username, password },
    timeout,
    headers: finalHeaders,
  };

  return this.helpers.request(options);
}
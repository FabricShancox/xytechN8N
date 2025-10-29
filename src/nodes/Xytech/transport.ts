import type {
  IExecuteFunctions,
  IDataObject,
  IHttpRequestOptions,
  IHttpRequestMethods,
} from 'n8n-workflow';

export function buildHeaders(params: IDataObject = {}): IDataObject {
  const headers: Record<string, string> = { Accept: 'application/json' };

  // SaveArgument header (already pre-built by your UI helpers)
  if ((params as any)?.saveArgument && typeof (params as any).saveArgument === 'object') {
    Object.assign(headers, (params as any).saveArgument as Record<string, string>);
  }

  // Custom headers collection
  const customHeaders = (((params as any)?.customHeaders?.header) ?? []) as Array<{ key: string; val: string }>;
  for (const h of customHeaders) if (h?.key) headers[h.key] = h.val ?? '';

  return headers as IDataObject;
}

function normalizeFullResponse(resp: any): { statusCode?: number; headers: IDataObject; body: any } {
  // axios-style: { status, headers, data }
  if (resp && typeof resp === 'object' && 'status' in resp && 'data' in resp) {
    return {
      statusCode: typeof resp.status === 'number' ? resp.status : undefined,
      headers: (resp.headers ?? {}) as IDataObject,
      body: resp.data,
    };
  }

  // request-style (n8n legacy): { statusCode, headers, body }
  if (resp && typeof resp === 'object' && 'statusCode' in resp && 'body' in resp) {
    return {
      statusCode: typeof resp.statusCode === 'number' ? resp.statusCode : undefined,
      headers: (resp.headers ?? {}) as IDataObject,
      body: resp.body,
    };
  }

  // Fallback: unknown shape — treat the whole thing as body
  return {
    statusCode: undefined,
    headers: {},
    body: resp,
  };
}

export async function xytechRequest(
  this: IExecuteFunctions,
  method: IHttpRequestMethods,
  path: string,
  body?: IDataObject,
  qs?: IDataObject,
  timeout = 60000,
  headers?: IDataObject,
  opts?: { fullResponse?: boolean },
) {
  const creds = await this.getCredentials('xytechApi');
  const { baseUrl, username, password } = creds as { baseUrl: string; username: string; password: string };

  const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;

  const finalHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...((headers as Record<string, string>) ?? {}),
  };

  // Only include a body if it's non-empty
  const hasBody = body && Object.keys(body).length > 0;

  const options: IHttpRequestOptions = {
    method,
    url,
    qs,                        // n8n will encode it
    headers: finalHeaders,
    timeout,
    auth: { username, password },
    json: true,
    ...(hasBody ? { body } : {}), // no body for GET
    ...(opts?.fullResponse ? { returnFullResponse: true as any } : {}),
  };

  const resp = await this.helpers.httpRequest(options);

  if (opts?.fullResponse) {
    // Normalize axios-style and request-style into a single shape
    return normalizeFullResponse(resp);
  }

  // Default: parsed body only
  // - axios: resp === data
  // - request-style: resp === body
  return resp;
}
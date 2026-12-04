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
  if (resp && typeof resp === 'object' && 'status' in resp && 'data' in resp) {
    // axios-style
    return {
      statusCode: typeof resp.status === 'number' ? resp.status : undefined,
      headers: (resp.headers ?? resp.responseHeaders ?? {}) as IDataObject,
      body: resp.data,
    };
  }

  if (resp && typeof resp === 'object' && 'statusCode' in resp && 'body' in resp) {
    // request-style / n8n fullResponse
    return {
      statusCode: typeof resp.statusCode === 'number' ? resp.statusCode : undefined,
      headers: (resp.headers ?? resp.responseHeaders ?? {}) as IDataObject,
      body: resp.body,
    };
  }

  return { statusCode: undefined, headers: {}, body: resp };
}

export async function xytechRequest(
  this: IExecuteFunctions,
  method: IHttpRequestMethods,
  path: string,
  body?: IDataObject,
  qs?: IDataObject,
  timeout = 60000,
  headers?: IDataObject,
  opts?: { fullResponse?: boolean; ignoreHttpStatusErrors?: boolean },
) {
  const creds = await this.getCredentials('xytechApi');
  const { baseUrl, username, password } = creds as { baseUrl: string; username: string; password: string };

  const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;

  const finalHeaders: Record<string, string> = {
    Accept: 'application/json',
    ...((headers as Record<string, string>) ?? {}),
  };

  // ✅ Always append validateQueryParameters=false for all GET List calls
  // (you can adjust this logic if you only want it for certain endpoints)
  const qsFinal: IDataObject = {
    ...(qs || {}),
    validateQueryParameters: false,
  };

  // Only include a body if it's non-empty
  const hasBody = body && Object.keys(body).length > 0;

  const options: IHttpRequestOptions = {
    method,
    url,
    qs: qsFinal, // ← ensures parameter is always passed
    headers: finalHeaders,
    timeout,
    auth: { username, password },
    json: true,
    ...(hasBody ? { body } : {}), // no body for GET
    returnFullResponse: true as any,
    ignoreHttpStatusErrors: !!opts?.ignoreHttpStatusErrors,
  };

  try {
    const resp = await this.helpers.httpRequest(options);
    return normalizeFullResponse(resp);
  } catch (err: any) {
    if (err?.response) return normalizeFullResponse(err.response);
    // No HTTP response (timeout, DNS, connection refused). Never return the raw
    // error object: its request config carries the credential username/password.
    return {
      statusCode: undefined,
      headers: {},
      body: { error: String(err?.message ?? 'Request failed'), code: err?.code },
    };
  }
}
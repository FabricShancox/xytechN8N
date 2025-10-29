"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildHeaders = buildHeaders;
exports.xytechRequest = xytechRequest;
function buildHeaders(params = {}) {
    const headers = { Accept: 'application/json' };
    // SaveArgument header (already pre-built by your UI helpers)
    if (params?.saveArgument && typeof params.saveArgument === 'object') {
        Object.assign(headers, params.saveArgument);
    }
    // Custom headers collection
    const customHeaders = ((params?.customHeaders?.header) ?? []);
    for (const h of customHeaders)
        if (h?.key)
            headers[h.key] = h.val ?? '';
    return headers;
}
function normalizeFullResponse(resp) {
    // axios-style: { status, headers, data }
    if (resp && typeof resp === 'object' && 'status' in resp && 'data' in resp) {
        return {
            statusCode: typeof resp.status === 'number' ? resp.status : undefined,
            headers: (resp.headers ?? {}),
            body: resp.data,
        };
    }
    // request-style (n8n legacy): { statusCode, headers, body }
    if (resp && typeof resp === 'object' && 'statusCode' in resp && 'body' in resp) {
        return {
            statusCode: typeof resp.statusCode === 'number' ? resp.statusCode : undefined,
            headers: (resp.headers ?? {}),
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
async function xytechRequest(method, path, body, qs, timeout = 60000, headers, opts) {
    const creds = await this.getCredentials('xytechApi');
    const { baseUrl, username, password } = creds;
    const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;
    const finalHeaders = {
        Accept: 'application/json',
        ...(headers ?? {}),
    };
    // Only include a body if it's non-empty
    const hasBody = body && Object.keys(body).length > 0;
    const options = {
        method,
        url,
        qs, // n8n will encode it
        headers: finalHeaders,
        timeout,
        auth: { username, password },
        json: true,
        ...(hasBody ? { body } : {}), // no body for GET
        ...(opts?.fullResponse ? { returnFullResponse: true } : {}),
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

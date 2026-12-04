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
    if (resp && typeof resp === 'object' && 'status' in resp && 'data' in resp) {
        // axios-style
        return {
            statusCode: typeof resp.status === 'number' ? resp.status : undefined,
            headers: (resp.headers ?? resp.responseHeaders ?? {}),
            body: resp.data,
        };
    }
    if (resp && typeof resp === 'object' && 'statusCode' in resp && 'body' in resp) {
        // request-style / n8n fullResponse
        return {
            statusCode: typeof resp.statusCode === 'number' ? resp.statusCode : undefined,
            headers: (resp.headers ?? resp.responseHeaders ?? {}),
            body: resp.body,
        };
    }
    return { statusCode: undefined, headers: {}, body: resp };
}
async function xytechRequest(method, path, body, qs, timeout = 60000, headers, opts) {
    const creds = await this.getCredentials('xytechApi');
    const { baseUrl, username, password } = creds;
    const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;
    const finalHeaders = {
        Accept: 'application/json',
        ...(headers ?? {}),
    };
    // ✅ Always append validateQueryParameters=false for all GET List calls
    // (you can adjust this logic if you only want it for certain endpoints)
    const qsFinal = {
        ...(qs || {}),
        validateQueryParameters: false,
    };
    // Only include a body if it's non-empty
    const hasBody = body && Object.keys(body).length > 0;
    const options = {
        method,
        url,
        qs: qsFinal, // ← ensures parameter is always passed
        headers: finalHeaders,
        timeout,
        auth: { username, password },
        json: true,
        ...(hasBody ? { body } : {}), // no body for GET
        returnFullResponse: true,
        ignoreHttpStatusErrors: !!opts?.ignoreHttpStatusErrors,
    };
    try {
        const resp = await this.helpers.httpRequest(options);
        return normalizeFullResponse(resp);
    }
    catch (err) {
        if (err?.response)
            return normalizeFullResponse(err.response);
        // No HTTP response (timeout, DNS, connection refused). Never return the raw
        // error object: its request config carries the credential username/password.
        return {
            statusCode: undefined,
            headers: {},
            body: { error: String(err?.message ?? 'Request failed'), code: err?.code },
        };
    }
}

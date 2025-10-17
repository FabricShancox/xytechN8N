"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildHeaders = buildHeaders;
exports.xytechRequest = xytechRequest;
function buildHeaders(params = {}) {
    const headers = {
        Accept: 'application/json',
        // Intentionally do not set a default Content-Type here so callers can override it
    };
    // Merge SaveArgument (if present) into headers
    if (params?.saveArgument && typeof params.saveArgument === 'object') {
        Object.assign(headers, params.saveArgument);
    }
    // Merge customHeaders.fixedCollection -> header[]
    const customHeaders = ((params?.customHeaders?.header) ?? []);
    for (const h of customHeaders) {
        if (h?.key)
            headers[h.key] = h.val ?? '';
    }
    return headers;
}
async function xytechRequest(method, path, body, qs, timeout = 60000, headers) {
    const creds = await this.getCredentials('xytechApi');
    const { baseUrl, username, password } = creds;
    const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;
    // Merge headers: provide a sane default Accept and respect caller overrides (esp. Content-Type)
    const defaultHeaders = {
        Accept: 'application/json',
    };
    const finalHeaders = { ...defaultHeaders, ...(headers ?? {}) };
    const options = {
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

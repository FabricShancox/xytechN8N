"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.xytechRequest = xytechRequest;
async function xytechRequest(method, // <= type this properly
path, body, qs, timeout = 60000, headers) {
    const creds = await this.getCredentials('xytechApi');
    const { baseUrl, username, password } = creds;
    const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;
    const options = {
        method, // now typed as IHttpRequestMethods
        url,
        body,
        qs,
        json: true,
        auth: { username, password },
        timeout,
        headers,
    };
    return this.helpers.request(options);
}

import type {
  IExecuteFunctions,
  IDataObject,
  IHttpRequestOptions,
  IHttpRequestMethods,
} from 'n8n-workflow';

export async function xytechRequest(
  this: IExecuteFunctions,
  method: IHttpRequestMethods,   // <= type this properly
  path: string,
  body?: IDataObject,
  qs?: IDataObject,
  timeout = 60000,
  headers?: IDataObject,
) {
  const creds = await this.getCredentials('xytechApi');
  const { baseUrl, username, password } = creds as unknown as {
    baseUrl: string;
    username: string;
    password: string;
  };

  const url = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : '/' + path}`;

  const options: IHttpRequestOptions = {
    method,                       // now typed as IHttpRequestMethods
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
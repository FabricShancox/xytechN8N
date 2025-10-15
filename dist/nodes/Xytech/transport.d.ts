import type { IExecuteFunctions, IDataObject, IHttpRequestMethods } from 'n8n-workflow';
export declare function xytechRequest(this: IExecuteFunctions, method: IHttpRequestMethods, // <= type this properly
path: string, body?: IDataObject, qs?: IDataObject, timeout?: number, headers?: IDataObject): Promise<any>;

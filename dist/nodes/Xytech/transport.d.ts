import type { IExecuteFunctions, IDataObject, IHttpRequestMethods } from 'n8n-workflow';
export declare function buildHeaders(params?: IDataObject): IDataObject;
export declare function xytechRequest(this: IExecuteFunctions, method: IHttpRequestMethods, path: string, body?: IDataObject, qs?: IDataObject, timeout?: number, headers?: IDataObject, opts?: {
    fullResponse?: boolean;
    ignoreHttpStatusErrors?: boolean;
}): Promise<{
    statusCode?: number;
    headers: IDataObject;
    body: any;
}>;

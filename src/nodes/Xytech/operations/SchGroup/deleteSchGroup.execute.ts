import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';
import { applyCustomParams } from '../../utils/parameters'; // Assuming applyCustomParams is available here

export async function execDeleteSchGroup(this: any, i: number, returnItems: Array<{ json: IDataObject }>) {
  const groupCode = this.getNodeParameter('group_code', i) as string;
  if (!groupCode || String(groupCode).trim() === '') {
    throw new Error('Group Code) is required.');
  }

  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};

  // Build headers (auth + SaveArgument + any custom headers)
  const headers = (buildHeaders(gp) || {}) as IDataObject;

  // Query params (optional)
  const qs: IDataObject = {};
  // Simplified custom query param extraction using the utility function
  applyCustomParams(gp, qs); 
  
  const endpoint = `/SchGroup/group_code=${encodeURIComponent(groupCode)}`;
  const res = await xytechRequest.call(
    this,
    'DELETE',
    endpoint,
    undefined as unknown as IDataObject,
    qs,
    undefined,
    headers,
  );

  const statusCode = (res && typeof (res as any).statusCode === 'number') ? (res as any).statusCode : undefined;

  returnItems.push({
    json: {
      ok: true,
      group_code: groupCode,
      endpoint,
      statusCode: statusCode ?? (res ? undefined : 204),
      request: {
        method: 'DELETE',
        url: endpoint,
        headers,
        qs,
      },
      response: res ?? { status: 204, message: 'No Content' },
    },
  });
}
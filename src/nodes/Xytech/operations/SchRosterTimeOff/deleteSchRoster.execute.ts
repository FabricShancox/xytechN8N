import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { applyCustomParams } from '../../utils/parameters';
import { toStringSafe } from '../../utils/parameters/safe';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execDeleteSchRosterTimeOff(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // 1) Required identifier
  const trxNo = toStringSafe(this.getNodeParameter('trx_no', i, '')).trim();
  if (!trxNo) {
    throw new Error('Transaction No (trx_no) is required.');
  }

  // 2) Optional request-level params (headers & qs)
  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;
  headers['Accept'] = headers['Accept'] || 'application/json';

  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  // 3) Endpoint
  const endpoint = `/SchRosterTimeOff/trx_no=${encodeURIComponent(trxNo)}`;

  // 4) Debug URL (handy during iteration)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  // 5) Execute
  try {
    const res = await xytechRequest.call(
      this,
      'DELETE',
      endpoint,
      undefined, // no body for delete
      qs,
      undefined,
      headers,
      { fullResponse: true },
    );

    const statusCode = (res as any)?.statusCode as number | undefined;
    const responseBody = (res as any)?.body ?? res;

    return [
      {
        json: {
          ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
          trx_no: trxNo,
          endpoint,
          statusCode,
          // DEBUG
          // _debug_requestUrl: fullUrl,
          // _debug_headers: headers,
          // _debug_qs: qs,
          // _debug_rawResponseBody: responseBody,
        },
      },
    ];
  } catch (err) {
    const e: any = err || {};
    const resp = e.response || {};
    const statusCode = resp.statusCode;
    const respHeaders = resp.headers ?? {};
    const respBody = resp.body ?? e.error ?? e.message;

    return [
      {
        json: {
          ok: false,
          error: String(e.message || 'Request failed'),
          trx_no: trxNo,
          endpoint,
          statusCode,
          // DEBUG
          _debug_requestUrl: fullUrl,
          _debug_headers: headers,
          _debug_qs: qs,
          _debug_rawResponseHeaders: respHeaders,
          _debug_rawResponseBody: respBody,
        },
      },
    ];
  }
}
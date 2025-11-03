// src/nodes/Xytech/operations/JmWoTransaction/deleteJmWoTransaction.execute.ts
import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { applyCustomParams } from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';
import { toStringSafe } from '../../utils/parameters/safe';

export async function execDeleteJmWoTransaction(
  this: IExecuteFunctions,
  i: number,
  returnItems: Array<{ json: IDataObject }>
): Promise<void> {
  // Required parameters (safe)
  const woNoSeq = toStringSafe(this.getNodeParameter('wo_no_seq', i));
  const trxNo = toStringSafe(this.getNodeParameter('trx_no', i));

  if (!woNoSeq) throw new Error('Work Order No Seq (wo_no_seq) is required.');
  if (!trxNo) throw new Error('Transaction No (trx_no) is required.');

  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};

  // Build headers & query params
  const headers = buildHeaders(gp) as Record<string, string>;
  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  // ✅ Correct nested endpoint path
  const endpoint = `/JmWoTransaction/wo_no_seq=${encodeURIComponent(
    woNoSeq
  )}/jm_wo_transaction/trx_no=${encodeURIComponent(trxNo)}`;

  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  try {
    // Perform DELETE with full response so we get headers + status
    const resp = await xytechRequest.call(
      this,
      'DELETE',
      endpoint,
      undefined,
      qs,
      undefined,
      headers,
      { fullResponse: true },
    );

    const body = (resp as any)?.body ?? null;
    const hdrs = (resp as any)?.headers ?? {};
    const statusCode = (resp as any)?.statusCode;

    returnItems.push({
      json: {
        ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
        wo_no_seq: woNoSeq,
        trx_no: trxNo,
        meta: {
          method: 'DELETE',
          headers: hdrs,
          statusCode,
        },
        // _debug: {
        //   requestUrl: fullUrl,
        //   requestHeaders: headers,
        //   queryParams: qs,
        //   rawBody: body,
        //   responseHeaders: hdrs,
        //   statusCode,
        // },
      },
    });
  } catch (err: any) {
    const resp = err?.response || {};
    const hdrs = resp?.headers ?? {};
    const statusCode = resp?.statusCode;

    returnItems.push({
      json: {
        ok: false,
        error: String(err?.message || 'Request failed'),
        wo_no_seq: woNoSeq,
        trx_no: trxNo,
        meta: {
          method: 'DELETE',
          statusCode,
          headers: hdrs,
        },
        // _debug: {
        //   requestUrl: fullUrl,
        //   requestHeaders: headers,
        //   queryParams: qs,
        //   responseHeaders: hdrs,
        //   responseBody: resp?.body ?? null,
        //   errorStack: err?.stack,
        //   statusCode,
        // },
      },
    });
  }
}
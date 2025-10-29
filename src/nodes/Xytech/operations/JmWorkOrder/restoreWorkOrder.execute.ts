import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';
import { applyCustomParams } from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';
import { sa, applySaveArgumentHeaders } from '../../utils/headers/saveArgument';

/**
 * Restore a Work Order by PATCHing just a saveArgument Header.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
export async function execRestoreWorkOrder(
  this: any,
  i: number,
  returnItems: Array<{ json: IDataObject }>
): Promise<void> {
  const woNoSeq = this.getNodeParameter('wo_no_seq', i) as string;
  if (!woNoSeq || String(woNoSeq).trim() === '') {
    throw new Error('Work Order No/Seq (wo_no_seq) is required.');
  }

  const gp = (this.getNodeParameter('restoreParameters', i, {}) as IDataObject) || {};

  // Build headers and enforce JSON Patch content type
  const headers = buildHeaders(gp) as Record<string, string>;
  const saveArg = sa.unvoidWorkOrder(woNoSeq);
  applySaveArgumentHeaders(headers, saveArg); // auto-selects application/json-patch+json for this action
  // Optional query params (merged via your utility)
  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  // PATCH the specific record
  const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;

  // Build readable debug URL (what qs resolves to)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  try {
    // Ask transport for full HTTP response, not just the parsed body
    const res = await xytechRequest.call(
      this,
      'PATCH',
      endpoint,
      undefined,
      qs,
      undefined,
      headers,
      { fullResponse: true },
    );

    const statusCode =
      res && typeof (res as any).statusCode === 'number'
        ? ((res as any).statusCode as number)
        : undefined;

    // Some n8n helpers return { body, headers, statusCode }
    const responseBody = (res as any)?.body ?? res;

    returnItems.push({
      json: {
        ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
        wo_no_seq: woNoSeq,
        endpoint,
        statusCode,
      },
    });
  } catch (err) {
    // Capture as much as possible for diagnosis (400s/405s will land here)
    const e: any = err || {};
    const resp = e.response || {};
    const statusCode = resp.statusCode;
    const respHeaders = resp.headers ?? {};
    const respBody = resp.body ?? e.error ?? e.message;

    returnItems.push({
      json: {
        ok: false,
        error: String(e.message || 'Request failed'),
        wo_no_seq: woNoSeq,
        endpoint,
        statusCode,
        // DEBUG
        _debug_requestUrl: fullUrl,
        _debug_qs: JSON.stringify(qs),
        _debug_headers: headers,
        _debug_rawResponseHeaders: respHeaders,
        _debug_rawResponseBody: respBody,
        request: {
          method: 'PATCH',
          url: endpoint,
        },
      },
    })
    // Do NOT rethrow here so your debug is visible even when continueOnFail=false.
    // If you prefer to let the outer runner handle errors, uncomment the next line:
    // throw err;
  }
}   
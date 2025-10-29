import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';
import { applyCustomParams } from '../../utils/parameters';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';
import { sa, applySaveArgumentHeaders } from '../../utils/headers/saveArgument';

/**
 * Void (soft-delete) a Work Order using SaveArgument: {"VoidWorkOrder":"<wo_no_seq>"}.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Sends a minimal body including wo_no_seq.
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
export async function execDeleteWorkOrder(
  this: any,
  i: number,
  returnItems: Array<{ json: IDataObject }>
): Promise<void> {
  const woNoSeq = this.getNodeParameter('wo_no_seq', i) as string;
  if (!woNoSeq || String(woNoSeq).trim() === '') {
    throw new Error('Work Order No/Seq (wo_no_seq) is required.');
  }

  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};

  // Build headers and apply SaveArgument centrally (sets Accept, Content-Type, SaveArgument)
  const headers = buildHeaders(gp) as Record<string, string>;
  const saveArg = sa.voidWorkOrder(woNoSeq);
  applySaveArgumentHeaders(headers, saveArg); // auto-selects application/json-patch+json for this action

  // Optional query params (merged via your utility)
  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  // Minimal body including key (some deployments require this even with SaveArgument)
  const body: IDataObject = {
    jm_work_order: [
      {
        wo_no_seq: woNoSeq,
      },
    ],
  };

  // PATCH the specific record
  const endpoint = `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`;

  // Build readable debug URL (what qs resolves to)
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  try {
    // Request full HTTP response for richer debug
    const res = await xytechRequest.call(
      this,
      'PATCH',
      endpoint,
      body,
      qs,
      undefined,
      headers,
      { fullResponse: true },
    );

    const statusCode =
      res && typeof (res as any).statusCode === 'number'
        ? ((res as any).statusCode as number)
        : undefined;

    const responseBody = (res as any)?.body ?? res;

    returnItems.push({
      json: {
        ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
        wo_no_seq: woNoSeq,
        endpoint,
        statusCode,
        // DEBUG
        // _debug_requestUrl: fullUrl,
        // _debug_qs: JSON.stringify(qs),
        // _debug_headers: headers,
        // _debug_body: body,
        // _debug_rawResponseHeaders: (res as any)?.headers ?? {},
        // _debug_rawResponseBody: responseBody,
        // request: { method: 'PATCH', url: endpoint },
      },
    });
  } catch (err) {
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
        _debug_body: body,
        _debug_rawResponseHeaders: respHeaders,
        _debug_rawResponseBody: respBody,
        request: { method: 'PATCH', url: endpoint },
      },
    });
  }
}
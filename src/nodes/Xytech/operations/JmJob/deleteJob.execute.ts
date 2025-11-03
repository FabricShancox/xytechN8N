// src/nodes/Xytech/operations/JmJob/deleteJob.execute.ts
import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../../transport';
import { applyCustomParams } from '../../utils/parameters';
import { toStringSafe } from '../../utils/parameters/safe';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

export async function execDeleteJob(
  this: any,
  i: number,
  returnItems: Array<{ json: IDataObject }>
): Promise<void> {
  // ✅ Safe, trim-proof read
  const jobNo = toStringSafe(this.getNodeParameter('job_no', i));
  if (!jobNo) {
    throw new Error('Job Number (job_no) is required.');
  }

  const gp = (this.getNodeParameter('deleteParameters', i, {}) as IDataObject) || {};

  // ✅ Headers & QS
  const headers = (buildHeaders(gp) || {}) as Record<string, string>;
  const qs: IDataObject = {};
  applyCustomParams(gp, qs);

  const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;

  // Pretty URL for debug
  const fullUrl = await getFullDebugUrl.call(this, endpoint, qs);

  try {
    // ✅ Ask for full response so we can surface statusCode/headers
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

    const statusCode: number | undefined =
      typeof (resp as any)?.statusCode === 'number' ? (resp as any).statusCode : undefined;

    returnItems.push({
      json: {
        ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
        job_no: jobNo,
        meta: {
          method: 'DELETE',
          statusCode,
          responseHeaders: (resp as any)?.headers ?? {},
        },
        // DEBUG
        _debug_requestUrl: fullUrl,
        _debug_qs: qs,
        _debug_headersSent: headers,
      },
    });
  } catch (err: any) {
    // Surface as much context as possible
    const resp = err?.response || {};
    const statusCode: number | undefined =
      typeof resp.statusCode === 'number' ? resp.statusCode : undefined;

    returnItems.push({
      json: {
        ok: false,
        error: String(err?.message || 'Request failed'),
        job_no: jobNo,
        meta: {
          method: 'DELETE',
          statusCode,
          responseHeaders: resp.headers ?? {},
        },
        // DEBUG
        _debug_requestUrl: fullUrl,
        _debug_qs: qs,
        _debug_headersSent: headers,
        _debug_rawResponseBody: resp.body ?? err?.error ?? null,
      },
    });
  }
}
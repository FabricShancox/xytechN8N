import type { IDataObject, IExecuteFunctions } from 'n8n-workflow';

/**
 * Helper to stringify IDataObject query parameter values for URL building,
 * ensuring complex values (like JSON objects for 'query' or 'sort') are preserved as strings.
 */
export function qsToStringRecord(qs: IDataObject = {}): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(qs)) {
    if (v === undefined || v === null) continue;
    // NOTE: This assumes JSON objects (like 'query' or 'sort') have already been stringified 
    // by the execution file or their respective utility functions.
    out[k] = typeof v === 'string' ? v : JSON.stringify(v);
  }
  return out;
}

/**
 * Builds the complete, readable URL path for debugging/logging.
 * @param endpoint The API path (e.g., '/JmJob/job_no=123').
 * @param qs The remaining query string parameters (non-encoded).
 */
export async function getFullDebugUrl(
  this: IExecuteFunctions,
  endpoint: string,
  qs: IDataObject,
): Promise<string> {
  // 1. Get Base URL from credentials
  const creds = await this.getCredentials('xytechApi');
  const baseUrl = (creds.baseUrl as string).replace(/\/+$/, '');
  
  // 2. Convert remaining query string parameters to string form for encoding
  const qsStr = new URLSearchParams(qsToStringRecord(qs)).toString();
  
  // 3. Combine parts
  return qsStr ? `${baseUrl}${endpoint}?${qsStr}` : `${baseUrl}${endpoint}`;
}
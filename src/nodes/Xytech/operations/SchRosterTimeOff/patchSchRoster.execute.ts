// src/nodes/Xytech/operations/SchRosterTimeOff/patchSchRosterTimeOff.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { normalizeDurationString } from '../../utils/parameters/normalize';

/** Merge the schema-backed fixedCollection created by createFieldsToUpdateParameter.
 * Structure:
 *   additionalFields: { field: [{ field: 'row_display', value: '...' }, ...] }
 */
function mergeAdditionalFields(collection: any): IDataObject {
  const out: IDataObject = {};
  if (!collection || typeof collection !== 'object') return out;

  const items = (collection.field ?? []) as Array<{ field: string; value: any }>;
  for (const it of items) {
    if (!it) continue;
    const name = (it as any).field;
    const value = (it as any).value;
    if (name) out[name] = value;
  }
  return out;
}

/** Merge the custom fields fixedCollection:
 *   customFields: { field: [{ name: 'some_key', value: '...' }, ...] }
 */
function mergeCustomFields(collection: any): IDataObject {
  const out: IDataObject = {};
  if (!collection || typeof collection !== 'object') return out;

  const items = (collection.field ?? []) as Array<{ name: string; value: any }>;
  for (const it of items) {
    if (!it) continue;
    const name = (it as any).name;
    const value = (it as any).value;
    if (name) out[name] = value;
  }
  return out;
}

/** Normalize setup/bumper time if present on the record map (in-place) */
function normalizeDurationFieldsOn(record: IDataObject) {
  if (Object.prototype.hasOwnProperty.call(record, 'setup_time')) {
    const v = (record as any).setup_time;
    const norm = v !== undefined ? normalizeDurationString(v) : undefined;
    if (norm !== undefined && norm !== '') (record as any).setup_time = norm;
    else delete (record as any).setup_time;
  }
  if (Object.prototype.hasOwnProperty.call(record, 'bumper_time')) {
    const v = (record as any).bumper_time;
    const norm = v !== undefined ? normalizeDurationString(v) : undefined;
    if (norm !== undefined && norm !== '') (record as any).bumper_time = norm;
    else delete (record as any).bumper_time;
  }
}

export async function execPatchSchRosterTimeOff(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // 1) Required identifier (single-record)
  const trxNo = String(this.getNodeParameter('trx_no', i, '') ?? '').trim();
  if (!trxNo) throw new Error('Transaction No (trx_no) is required.');

  // 2) Headers (description exposes customHeaders at the top level)
  const customHeadersParam = this.getNodeParameter('customHeaders', i, {}) as IDataObject;
  const headers = buildHeaders({ customHeaders: customHeadersParam }) as Record<string, string>;
  headers['Accept'] = headers['Accept'] || 'application/json';
  headers['Content-Type'] = headers['Content-Type'] || 'application/json-patch+json';

  // 3) Merge fields
  const schemaUpdates = mergeAdditionalFields(this.getNodeParameter('additionalFields', i, {}));
  const useCustom = this.getNodeParameter('addCustomFields', i, false) as boolean;
  const customUpdates = useCustom ? mergeCustomFields(this.getNodeParameter('customFields', i, {})) : {};

  // 4) Build one record and normalize duration-like fields if present
  const record: IDataObject = {
    trx_no: trxNo,          // scalar for PATCH body
    ...schemaUpdates,
    ...customUpdates,
  };
  normalizeDurationFieldsOn(record);

  // 5) Body matches spec key
  const body: IDataObject = { jm_wo_transaction: [record] };

  // 6) Endpoint uses trx_no (no wo_no_seq)
  const endpoint = `/SchRosterTimeOff/trx_no=${encodeURIComponent(trxNo)}`;

  // 7) Execute
  const resp = await xytechRequest.call(
    this,
    'PATCH',
    endpoint,
    body,
    undefined,
    undefined,
    headers,
    { fullResponse: true },
  );

  const responseBody = (resp as any)?.body ?? resp;
  const statusCode = (resp as any)?.statusCode;
  const responseHeaders = (resp as any)?.headers ?? {};

  const arr = Array.isArray(responseBody) ? responseBody : [responseBody];

  return arr.map((r) => ({
    json: {
      ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
      data: r,
      meta: {
        trx_no: trxNo,
        method: 'PATCH',
        statusCode,
        headers: responseHeaders,
      },
      // DEBUG:
      // _debug_endpoint: endpoint,
      // _debug_headers: headers,
      // _debug_body: body,
    },
  }));
}
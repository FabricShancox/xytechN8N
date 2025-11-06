// src/nodes/Xytech/operations/SchRosterTimeOff/createSchRosterTimeOff.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { toStringSafe } from '../../utils/parameters/safe';

/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` into a flat map */
function mergeInlineFields(collection: any, key = 'field'): IDataObject {
  const out: IDataObject = {};
  if (!collection || typeof collection !== 'object') return out;
  const items = (collection[key] ?? []) as Array<{ name: string; value: any }>;
  for (const it of items ?? []) {
    const name = (it as any)?.name ?? (it as any)?.field;
    const value = (it as any)?.value;
    if (name) out[name] = value;
  }
  return out;
}

/** Merge a fixedCollection for free-form custom fields */
function mergeCustomFields(collection: any): IDataObject {
  return mergeInlineFields(collection, 'field');
}

export async function execCreateSchRosterTimeOff(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // 1) Request-level headers
  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;
  if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (!headers['Accept']) headers['Accept'] = 'application/json';

  // 2) Multi-record collection (preferred path)
  const txRoot = (this.getNodeParameter('rosters', i, {}) as IDataObject) || {};
  const txs = (txRoot as any).roster as Array<IDataObject> | undefined;

  const records: IDataObject[] = [];

  if (Array.isArray(txs) && txs.length) {
    for (const t of txs) {
      const resourceCode = toStringSafe((t as any)?.resource_code);
      const begin = toStringSafe((t as any)?.trx_begin_dt);
      const end = toStringSafe((t as any)?.trx_end_dt);
      const timeOffType = toStringSafe((t as any)?.time_off_type_no) || '1';
      const groupCode = toStringSafe((t as any)?.group_code);

      // Hard validation to match your UI message
      if (!resourceCode || !begin || !end) {
        throw new Error('Each roster must include Start Time and End Time.');
      }

      // Optional per-record extras
      const perRecordSchema = mergeInlineFields((t as any).recordAdditionalFields);
      const perRecordCustom =
        ((t as any).recordAddCustomFields ? mergeCustomFields((t as any).recordCustomFields) : {}) as IDataObject;

      // Build exactly the shape your API expects (flat fields)
      const rec: IDataObject = {
        time_off_type_no: timeOffType,
        trx_begin_dt: begin,
        trx_end_dt: end,
        resource_code: resourceCode,
        ...(groupCode ? { group_code: groupCode } : {}),
        ...perRecordSchema,
        ...perRecordCustom,
      };

      records.push(rec);
    }
  } else {
    // 3) Fallback single-record path (if you still expose single inputs)
    const resourceCode = toStringSafe(this.getNodeParameter('resource_code', i, ''));
    const groupCode = toStringSafe(this.getNodeParameter('group_code', i, ''));
    const begin = toStringSafe(this.getNodeParameter('trx_begin_dt', i, ''));
    const end = toStringSafe(this.getNodeParameter('trx_end_dt', i, ''));
    const timeOffType = toStringSafe(this.getNodeParameter('time_off_type_no', i, '')) || '1';

    if (!resourceCode || !begin || !end) {
      throw new Error('Each roster must include Start Time and End Time.');
    }

    // Optional extras for fallback path
    const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;
    const schemaExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    const customExtras = useCustom ? extractFieldsToMap.call(this, i, 'customFields', 'name') : {};

    records.push({
      time_off_type_no: timeOffType,
      trx_begin_dt: begin,
      trx_end_dt: end,
      resource_code: resourceCode,
      ...(groupCode ? { group_code: groupCode } : {}),
      ...schemaExtras,
      ...customExtras,
    });
  }

  // 4) Body & endpoint
  const body: IDataObject = { jm_wo_transaction: records };
  const endpoint = '/SchRosterTimeOff';

  // 5) Execute
  const created = await xytechRequest.call(this, 'POST', endpoint, body, undefined, undefined, headers);

  return [
    {
      json: {
        ...(created as IDataObject),
        // DEBUG (uncomment if needed)
        // _debug_endpoint: endpoint,
        // _debug_headers: headers,
        // _debug_body: body,
        // _debug_recordCount: records.length,
      },
    },
  ];
}
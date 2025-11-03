// src/nodes/Xytech/operations/JmWoTransaction/createJmWoTransaction.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { normalizeDurationString } from '../../utils/parameters/normalize';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { toStringSafe } from '../../utils/parameters/safe';

/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` into a flat map */
function mergeInlineFields(collection: any, key = 'field'): IDataObject {
  const out: IDataObject = {};
  if (!collection || typeof collection !== 'object') return out;
  const items = (collection[key] ?? []) as Array<{ name: string; value: any }>;
  for (const it of items) {
    if (!it) continue;
    const name = (it as any).name ?? (it as any).field; // cope with either property
    const value = (it as any).value;
    if (name) out[name] = value;
  }
  return out;
}

/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` for free-form custom fields */
function mergeCustomFields(collection: any): IDataObject {
  return mergeInlineFields(collection, 'field');
}

/** Normalize setup/bumper fields on a record map in-place and return it */
function normalizeSetupAndBumper(map: IDataObject): IDataObject {
  const rawSetup = map.setup_time as unknown;
  const rawBumper = map.bumper_time as unknown;

  if (rawSetup !== undefined) {
    const norm = normalizeDurationString(toStringSafe(rawSetup));
    if (norm) map.setup_time = norm;
    else delete map.setup_time;
  }

  if (rawBumper !== undefined) {
    const norm = normalizeDurationString(toStringSafe(rawBumper));
    if (norm) map.bumper_time = norm;
    else delete map.bumper_time;
  }

  return map;
}

export async function execCreateJmWoTransaction(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  // 1) Parent WO (safe)
  const woNoSeq = toStringSafe(this.getNodeParameter('wo_no_seq', i));
  if (!woNoSeq) {
    throw new Error('Work Order No Seq (wo_no_seq) is required.');
  }

  // 2) Request-level headers
  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;

  // 3) Multi-record collection (preferred)
  const txRoot = (this.getNodeParameter('transactions', i, {}) as IDataObject) || {};
  const txs = (txRoot as any).transaction as Array<IDataObject> | undefined;

  const records: IDataObject[] = [];

  if (Array.isArray(txs) && txs.length) {
    for (const t of txs) {
      const resourceCode = toStringSafe((t as any)?.resource_code);
      if (!resourceCode) continue;

      // per-record additional/custom fields
      const perRecordSchema = mergeInlineFields((t as any).recordAdditionalFields);
      const perRecordCustom = ((t as any).recordAddCustomFields
        ? mergeCustomFields((t as any).recordCustomFields)
        : {}) as IDataObject;

      // Normalize duration-like fields if present on this record’s schema/custom bundle
      normalizeSetupAndBumper(perRecordSchema);
      normalizeSetupAndBumper(perRecordCustom);

      const rec: IDataObject = {
        resource_code: { resource_code: resourceCode },
        ...(toStringSafe((t as any).group_code) ? { group_code: toStringSafe((t as any).group_code) } : {}),
        ...perRecordSchema,
        ...perRecordCustom,
      };

      records.push(rec);
    }
  } else {
    // 4) Fallback single record (legacy)
    const resourceCode = toStringSafe(this.getNodeParameter('resource_code', i, ''));
    const groupCode = toStringSafe(this.getNodeParameter('group_code', i, ''));
    if (!resourceCode) {
      throw new Error('Resource Code is required (either add a Transaction or set the single Resource Code).');
    }

    // If you’ve exposed top-level additional/custom fields for the fallback path:
    const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;
    const schemaExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    const customExtras = useCustom ? extractFieldsToMap.call(this, i, 'customFields', 'name') : {};

    // Normalize durations on the extra maps before merge
    normalizeSetupAndBumper(schemaExtras);
    normalizeSetupAndBumper(customExtras);

    records.push({
      resource_code: { resource_code: resourceCode },
      ...(groupCode ? { group_code: groupCode } : {}),
      ...schemaExtras,
      ...customExtras,
    });
  }

  const body: IDataObject = { jm_wo_transaction: records };

  // 5) Endpoint (nested route)
  const endpoint = `/JmWoTransaction/wo_no_seq=${encodeURIComponent(woNoSeq)}/jm_wo_transaction`;

  // 6) Execute
  const created = await xytechRequest.call(this, 'POST', endpoint, body, undefined, undefined, headers);

  return [
    {
      json: {
        ...(created as IDataObject),
        // DEBUG (uncomment while iterating)
        // _debug_endpoint: endpoint,
        // _debug_headers: headers,
        // _debug_body: body,
        // _debug_recordCount: records.length,
      },
    },
  ];
}
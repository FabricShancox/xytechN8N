import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
// headers
import { buildHeaders } from '../../utils/headers';
// parameters
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { normalizeDurationString } from '../../utils/parameters/normalize';


export async function execPatchWorkOrder(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // Required identifier
  const woNoSeq = this.getNodeParameter('wo_no_seq', i) as string;

  // Optional custom fields check
  const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;

  // Optional headers/SaveArgument
  const gp = (this.getNodeParameter('patchParameters', i, {}) as IDataObject) || {};

  // 1. Extract schema-driven fields (key is 'field')
  const schemaFields = extractFieldsToMap.call(this, i, 'fieldsToUpdate', 'field');

  // 2. Extract custom fields (key is 'name' for patch/arbitrary fields)
  let customFields: IDataObject = {};
  if (useCustom) {
    customFields = extractFieldsToMap.call(this, i, 'customFields', 'name');
  }

  // 3. EXPLICITLY NORMALIZE DURATION FIELDS (Setup/Bumper)
  // Check if either field was updated and requires normalization
  const rawSetupTime = schemaFields.setup_time;
  const rawBumperTime = schemaFields.bumper_time;
  
  // Normalize if value exists; if not, they won't be added to the payload.
  const setupTime = rawSetupTime !== undefined ? normalizeDurationString(rawSetupTime) : undefined;
  const bumperTime = rawBumperTime !== undefined ? normalizeDurationString(rawBumperTime) : undefined;
  
  // Clean up the schemaFields map if they exist to prevent raw string duplication
  if (rawSetupTime !== undefined) delete schemaFields.setup_time;
  if (rawBumperTime !== undefined) delete schemaFields.bumper_time;

  // Build the "POST-like" payload for PATCH
  // { "jm_work_order": [ { "wo_no_seq": { "wo_no_seq": <key> }, <field1>: <val1>, ... } ] }
  const record: IDataObject = {
    wo_no_seq: { wo_no_seq: woNoSeq },
    
    // Add normalized fields only if they were passed and successfully normalized
    ...(setupTime ? { setup_time: setupTime } : {}),
    ...(bumperTime ? { bumper_time: bumperTime } : {}),
    
    // Add all other fields
    ...schemaFields,
    ...customFields,
  };

  const payload: IDataObject = { jm_work_order: [record] };

  // Build headers and enforce JSON Patch content type
  const headers = buildHeaders(gp) as Record<string, string>;
  headers['Accept'] = headers['Accept'] || 'application/json';
  headers['Content-Type'] = 'application/json-patch+json'; 

  // Endpoint targeting the specific Work Order key
  const resp = await xytechRequest.call(
    this,
    'PATCH',
    `/JmWorkOrder/wo_no_seq=${encodeURIComponent(woNoSeq)}`,
    payload,
    undefined,
    undefined,
    headers,
    { fullResponse: true },
  );

  const body = (resp as any)?.body;
  const hdrs = (resp as any)?.headers ?? {};
  const statusCode = (resp as any)?.statusCode;

  const arr = Array.isArray(body) ? body : [body];
  return arr.map((r) => ({
    json: {
      ok: true,
      data: r,
      meta: {
        wo_no_seq: woNoSeq,
        method: 'PATCH',
        headers: hdrs,
        statusCode,
      },
    },
  }));
}
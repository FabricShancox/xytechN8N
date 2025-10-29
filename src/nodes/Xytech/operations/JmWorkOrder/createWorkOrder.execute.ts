import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { normalizeDurationString } from '../../utils/parameters/normalize';
import {
  applySaveArgumentHeaders,
  resolveSaveArgumentHeader,
  normalizeSaveArgumentUi,
  applySaveArgumentBodyEffects,
} from '../../utils/headers/saveArgument';

export async function execCreateWorkOrder(this: IExecuteFunctions, i: number): Promise<INodeExecutionData[]> {
  // --- Core fields ---
  const wo_desc = this.getNodeParameter('wo_desc', i) as string;
  const wo_type_no = this.getNodeParameter('wo_type_no', i) as number;
  const wo_begin_dt = this.getNodeParameter('wo_begin_dt', i) as string;
  const wo_end_dt = this.getNodeParameter('wo_end_dt', i) as string;
  const jobNo = this.getNodeParameter('job_no', i, undefined) as number | undefined;
  const useCustom = this.getNodeParameter('useCustomFields', i, false) as boolean;

  // --- Headers & SaveArgument ---
  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;

  const rawSaveArg = (this.getNodeParameter('saveArgument', i, {}) as IDataObject) || {};
  const normalized = normalizeSaveArgumentUi(rawSaveArg);
  const saveArgHeader = resolveSaveArgumentHeader(rawSaveArg);
  if (saveArgHeader) applySaveArgumentHeaders(headers, saveArgHeader);

  // --- Extract fields ---
  const schemaExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field');
  const customExtras = useCustom ? extractFieldsToMap.call(this, i, 'customFields', 'name') : {};

  // --- Normalize duration fields ---
  const rawSetupTime = (schemaExtras as any).setup_time;
  const rawBumperTime = (schemaExtras as any).bumper_time;
  const setupTime = normalizeDurationString(rawSetupTime);
  const bumperTime = normalizeDurationString(rawBumperTime);
  if (rawSetupTime) delete (schemaExtras as any).setup_time;
  if (rawBumperTime) delete (schemaExtras as any).bumper_time;

  // --- Build payload ---
  const record: IDataObject = {
    wo_desc,
    wo_type_no: { wo_type_no },
    wo_begin_dt,
    wo_end_dt,
    ...(jobNo ? { job_no: { job_no: jobNo } } : {}),
    ...(setupTime ? { setup_time: setupTime } : {}),
    ...(bumperTime ? { bumper_time: bumperTime } : {}),
    ...schemaExtras,
    ...customExtras,
  };

  // ✅ Centralized SaveArgument → body effects (e.g., add wo_template_no)
  applySaveArgumentBodyEffects('JmWorkOrder', normalized, record as Record<string, unknown>);

  const body: IDataObject = { jm_work_order: [record] };

  // --- Request ---
  const created = await xytechRequest.call(this, 'POST', '/JmWorkOrder', body, undefined, undefined, headers);

  // --- Return (with optional debug) ---
  return [
    {
      json: {
        ...(created as IDataObject),
        _debug_saveArgument_raw: rawSaveArg,
        _debug_saveArgument_normalized: normalized,
        _debug_saveArgument_header: saveArgHeader,
        _debug_headers_final: headers,
        _debug_body_sent: body,
      },
    },
  ];
}
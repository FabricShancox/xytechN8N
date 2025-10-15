import type {
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  IDataObject,
} from 'n8n-workflow'; import { properties } from './descriptions';
import { xytechRequest } from './transport';

export class Xytech implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'Xytech',
    name: 'xytech',
    icon: 'file:xytech.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
    description: 'Xytech integration (minimal scaffold)',
    defaults: { name: 'Xytech' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'xytechApi', required: true }],
    properties,
  };

  async execute(this: IExecuteFunctions) {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];

    for (let i = 0; i < items.length; i++) {
      const resource = this.getNodeParameter('resource', i) as string;
      const operation = this.getNodeParameter('operation', i) as string;

      // Health → Ping
      if (resource === 'health' && operation === 'ping') {
        const endpoint = this.getNodeParameter('endpoint', i) as string;
        const timeout = this.getNodeParameter('timeout', i) as number;
        const res = await xytechRequest.call(this, 'GET', endpoint, undefined, undefined, timeout);
        out.push({ json: { ok: true, endpoint, result: res } });
        continue;
      }

      // Jobs → Get Job (path key-value style: /JmJob/job_no=123)
      if (resource === 'jobs' && operation === 'getJob') {
        const jobNo = this.getNodeParameter('job_no', i) as string;

        // Read the GET Parameters collection
        const gp = (this.getNodeParameter('getParams', i, {}) ?? {}) as IDataObject;

        // Build query string object
        const qs: IDataObject = {};

        // Defaults/toggles — default to ignore unless explicitly true
        qs.alternatekeyhandling =
          gp.alternatekeyhandling === true ? 'include' : 'ignore';

        qs.nullvaluehandling =
          gp.nullvaluehandling === true ? 'include' : 'ignore';

        // Pagination/sort (optional; useful for list later)
        if (gp.pageSize) qs.pageSize = gp.pageSize as number;
        if (gp.page) qs.page = gp.page as number;

        // Sort → JSON array string expected by Xytech (e.g., ["job_desc desc"])
        const sortPairs = (gp.sort as IDataObject)?.by as IDataObject[] | undefined;
        if (Array.isArray(sortPairs) && sortPairs.length) {
          const exprs = sortPairs.map(s => (s.expr as string)?.trim()).filter(Boolean) as string[];
          if (exprs.length) qs.sort = JSON.stringify(exprs);
        }

// Result Columns: builder vs custom (send as ?resultColumns=... only if provided)
const mode = (gp.resultColumnsMode as string) ?? 'builder';

if (mode === 'builder') {
  const rc: IDataObject = {};
  let hasAny = false;

  // Top-level jm_job (multiOptions)
  const LCols = (gp.resultColumnsL as string[]) || [];
  if (Array.isArray(LCols) && LCols.length) {
    rc['jm_job'] = LCols;
    hasAny = true;
  }

  // Sub-tables
  const subTables = ((gp.resultColumnsSubTables as IDataObject)?.table as IDataObject[]) || [];
  for (const t of subTables) {
    const tableName = ((t.tableName as string) || '').trim();
    if (!tableName) continue;

    const cols = ((t.columns as IDataObject)?.column as IDataObject[]) || [];
    const names = cols
      .map((c) => ((c.field as string) || '').trim())
      .filter(Boolean) as string[];

    if (names.length) {
      rc[tableName] = names;
      hasAny = true;
    }
  }

  // Only attach if at least one column/table selected
  if (hasAny) {
    qs.resultColumns = JSON.stringify(rc);
  } else {
    // ensure it's not set if previously present
    if ('resultColumns' in qs) delete qs.resultColumns;
  }
} else {
  // --- Custom JSON mode: accept object OR raw string; only add if non-empty ---
  const custom = gp.resultColumnsCustom as unknown;

  if (typeof custom === 'string') {
    const trimmed = custom.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      qs.resultColumns = trimmed; // as-is
    } else {
      // no valid JSON provided → do not send param
      if ('resultColumns' in qs) delete qs.resultColumns;
    }
  } else if (custom && Object.keys(custom as object).length) {
    qs.resultColumns = JSON.stringify(custom);
  } else {
    if ('resultColumns' in qs) delete qs.resultColumns;
  }
}

        // Custom Query Params
        const customParams = (gp.customParams as IDataObject)?.param as IDataObject[] | undefined;
        if (Array.isArray(customParams)) {
          for (const p of customParams) {
            const key = ((p.key as string) || '').trim();
            const val = (p.val as string) ?? '';
            if (key) qs[key] = val;
          }
        }

        // Build headers
        const headers: IDataObject = {};
        // SaveArgument as header (JSON -> string)
        if (gp.saveArgument && Object.keys(gp.saveArgument as object).length) {
          headers['SaveArgument'] = JSON.stringify(gp.saveArgument);
        }
        // Custom headers
        const customHeaders = (gp.customHeaders as IDataObject)?.header as IDataObject[] | undefined;
        if (Array.isArray(customHeaders)) {
          for (const h of customHeaders) {
            const key = ((h.key as string) || '').trim();
            const val = (h.val as string) ?? '';
            if (key) headers[key] = val;
          }
        }

        const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
        const res = await xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
        const result = Array.isArray(res) ? res : [res];
        out.push(...result.map((r) => ({ json: r })));
        continue;
      }

      // Jobs → Create Job (POST /JmJob)
      if (resource === 'jobs' && operation === 'createJob') {
        const job_desc = this.getNodeParameter('job_desc', i) as string;
        const cust_id = this.getNodeParameter('cust_id', i) as string;
        const job_type_no = this.getNodeParameter('job_type_no', i) as number;
        const status_code = this.getNodeParameter('status_code', i) as string;
        const extraPairs = this.getNodeParameter('additionalFields.field', i, []) as IDataObject[];
        const extras: IDataObject = {};
        for (const kv of extraPairs) {
          const key = (kv.fieldId as string || '').trim();
          if (key) extras[key] = kv.value as string;
        }

        const body: IDataObject = {
          jm_job: [
            {
              job_desc,
              cust_id,
              job_type_no,
              "Active": {
                status_code
              },
              ...extras,
            },
          ],
        };

        const created = await xytechRequest.call(this, 'POST', '/JmJob', body);
        out.push({ json: created });
        continue;
      }

      // Fallback
      out.push({ json: { ok: false, error: 'Not implemented', resource, operation }, pairedItem: { item: i } });
    }

    return [out];
  }
}
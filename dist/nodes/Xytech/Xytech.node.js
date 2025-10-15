"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Xytech = void 0;
const descriptions_1 = require("./descriptions");
const transport_1 = require("./transport");
class Xytech {
    constructor() {
        this.description = {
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
            properties: descriptions_1.properties,
        };
    }
    async execute() {
        const items = this.getInputData();
        const out = [];
        for (let i = 0; i < items.length; i++) {
            const resource = this.getNodeParameter('resource', i);
            const operation = this.getNodeParameter('operation', i);
            // Health → Ping
            if (resource === 'health' && operation === 'ping') {
                const endpoint = this.getNodeParameter('endpoint', i);
                const timeout = this.getNodeParameter('timeout', i);
                const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, undefined, timeout);
                out.push({ json: { ok: true, endpoint, result: res } });
                continue;
            }
            // Jobs → Get Job (path key-value style: /JmJob/job_no=123)
            if (resource === 'jobs' && operation === 'getJob') {
                const jobNo = this.getNodeParameter('job_no', i);
                // Read the GET Parameters collection
                const gp = (this.getNodeParameter('getParams', i, {}) ?? {});
                // Build query string object
                const qs = {};
                // Defaults/toggles — default to ignore unless explicitly true
                qs.alternatekeyhandling =
                    gp.alternatekeyhandling === true ? 'include' : 'ignore';
                qs.nullvaluehandling =
                    gp.nullvaluehandling === true ? 'include' : 'ignore';
                // Pagination/sort (optional; useful for list later)
                if (gp.pageSize)
                    qs.pageSize = gp.pageSize;
                if (gp.page)
                    qs.page = gp.page;
                // Sort → JSON array string expected by Xytech (e.g., ["job_desc desc"])
                const sortPairs = gp.sort?.by;
                if (Array.isArray(sortPairs) && sortPairs.length) {
                    const exprs = sortPairs.map(s => s.expr?.trim()).filter(Boolean);
                    if (exprs.length)
                        qs.sort = JSON.stringify(exprs);
                }
                // Result Columns: builder vs custom (send as ?resultColumns=... only if provided)
                const mode = gp.resultColumnsMode ?? 'builder';
                if (mode === 'builder') {
                    const rc = {};
                    let hasAny = false;
                    // Top-level jm_job (multiOptions)
                    const LCols = gp.resultColumnsL || [];
                    if (Array.isArray(LCols) && LCols.length) {
                        rc['jm_job'] = LCols;
                        hasAny = true;
                    }
                    // Sub-tables
                    const subTables = gp.resultColumnsSubTables?.table || [];
                    for (const t of subTables) {
                        const tableName = (t.tableName || '').trim();
                        if (!tableName)
                            continue;
                        const cols = t.columns?.column || [];
                        const names = cols
                            .map((c) => (c.field || '').trim())
                            .filter(Boolean);
                        if (names.length) {
                            rc[tableName] = names;
                            hasAny = true;
                        }
                    }
                    // Only attach if at least one column/table selected
                    if (hasAny) {
                        qs.resultColumns = JSON.stringify(rc);
                    }
                    else {
                        // ensure it's not set if previously present
                        if ('resultColumns' in qs)
                            delete qs.resultColumns;
                    }
                }
                else {
                    // --- Custom JSON mode: accept object OR raw string; only add if non-empty ---
                    const custom = gp.resultColumnsCustom;
                    if (typeof custom === 'string') {
                        const trimmed = custom.trim();
                        if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
                            qs.resultColumns = trimmed; // as-is
                        }
                        else {
                            // no valid JSON provided → do not send param
                            if ('resultColumns' in qs)
                                delete qs.resultColumns;
                        }
                    }
                    else if (custom && Object.keys(custom).length) {
                        qs.resultColumns = JSON.stringify(custom);
                    }
                    else {
                        if ('resultColumns' in qs)
                            delete qs.resultColumns;
                    }
                }
                // Custom Query Params
                const customParams = gp.customParams?.param;
                if (Array.isArray(customParams)) {
                    for (const p of customParams) {
                        const key = (p.key || '').trim();
                        const val = p.val ?? '';
                        if (key)
                            qs[key] = val;
                    }
                }
                // Build headers
                const headers = {};
                // SaveArgument as header (JSON -> string)
                if (gp.saveArgument && Object.keys(gp.saveArgument).length) {
                    headers['SaveArgument'] = JSON.stringify(gp.saveArgument);
                }
                // Custom headers
                const customHeaders = gp.customHeaders?.header;
                if (Array.isArray(customHeaders)) {
                    for (const h of customHeaders) {
                        const key = (h.key || '').trim();
                        const val = h.val ?? '';
                        if (key)
                            headers[key] = val;
                    }
                }
                const endpoint = `/JmJob/job_no=${encodeURIComponent(jobNo)}`;
                const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
                const result = Array.isArray(res) ? res : [res];
                out.push(...result.map((r) => ({ json: r })));
                continue;
            }
            // Jobs → Create Job (POST /JmJob)
            if (resource === 'jobs' && operation === 'createJob') {
                const job_desc = this.getNodeParameter('job_desc', i);
                const cust_id = this.getNodeParameter('cust_id', i);
                const job_type_no = this.getNodeParameter('job_type_no', i);
                const status_code = this.getNodeParameter('status_code', i);
                const extraPairs = this.getNodeParameter('additionalFields.field', i, []);
                const extras = {};
                for (const kv of extraPairs) {
                    const key = (kv.fieldId || '').trim();
                    if (key)
                        extras[key] = kv.value;
                }
                const body = {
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
                const created = await transport_1.xytechRequest.call(this, 'POST', '/JmJob', body);
                out.push({ json: created });
                continue;
            }
            // Fallback
            out.push({ json: { ok: false, error: 'Not implemented', resource, operation }, pairedItem: { item: i } });
        }
        return [out];
    }
}
exports.Xytech = Xytech;

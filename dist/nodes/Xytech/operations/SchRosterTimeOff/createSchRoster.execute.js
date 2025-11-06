"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateSchRosterTimeOff = execCreateSchRosterTimeOff;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const safe_1 = require("../../utils/parameters/safe");
/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` into a flat map */
function mergeInlineFields(collection, key = 'field') {
    const out = {};
    if (!collection || typeof collection !== 'object')
        return out;
    const items = (collection[key] ?? []);
    for (const it of items ?? []) {
        const name = it?.name ?? it?.field;
        const value = it?.value;
        if (name)
            out[name] = value;
    }
    return out;
}
/** Merge a fixedCollection for free-form custom fields */
function mergeCustomFields(collection) {
    return mergeInlineFields(collection, 'field');
}
async function execCreateSchRosterTimeOff(i) {
    // 1) Request-level headers
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    if (!headers['Content-Type'])
        headers['Content-Type'] = 'application/json';
    if (!headers['Accept'])
        headers['Accept'] = 'application/json';
    // 2) Multi-record collection (preferred path)
    const txRoot = this.getNodeParameter('rosters', i, {}) || {};
    const txs = txRoot.roster;
    const records = [];
    if (Array.isArray(txs) && txs.length) {
        for (const t of txs) {
            const resourceCode = (0, safe_1.toStringSafe)(t?.resource_code);
            const begin = (0, safe_1.toStringSafe)(t?.trx_begin_dt);
            const end = (0, safe_1.toStringSafe)(t?.trx_end_dt);
            const timeOffType = (0, safe_1.toStringSafe)(t?.time_off_type_no) || '1';
            const groupCode = (0, safe_1.toStringSafe)(t?.group_code);
            // Hard validation to match your UI message
            if (!resourceCode || !begin || !end) {
                throw new Error('Each roster must include Start Time and End Time.');
            }
            // Optional per-record extras
            const perRecordSchema = mergeInlineFields(t.recordAdditionalFields);
            const perRecordCustom = (t.recordAddCustomFields ? mergeCustomFields(t.recordCustomFields) : {});
            // Build exactly the shape your API expects (flat fields)
            const rec = {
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
    }
    else {
        // 3) Fallback single-record path (if you still expose single inputs)
        const resourceCode = (0, safe_1.toStringSafe)(this.getNodeParameter('resource_code', i, ''));
        const groupCode = (0, safe_1.toStringSafe)(this.getNodeParameter('group_code', i, ''));
        const begin = (0, safe_1.toStringSafe)(this.getNodeParameter('trx_begin_dt', i, ''));
        const end = (0, safe_1.toStringSafe)(this.getNodeParameter('trx_end_dt', i, ''));
        const timeOffType = (0, safe_1.toStringSafe)(this.getNodeParameter('time_off_type_no', i, '')) || '1';
        if (!resourceCode || !begin || !end) {
            throw new Error('Each roster must include Start Time and End Time.');
        }
        // Optional extras for fallback path
        const useCustom = this.getNodeParameter('useCustomFields', i, false);
        const schemaExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
        const customExtras = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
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
    const body = { jm_wo_transaction: records };
    const endpoint = '/SchRosterTimeOff';
    // 5) Execute
    const created = await transport_1.xytechRequest.call(this, 'POST', endpoint, body, undefined, undefined, headers);
    return [
        {
            json: {
                ...created,
                // DEBUG (uncomment if needed)
                // _debug_endpoint: endpoint,
                // _debug_headers: headers,
                // _debug_body: body,
                // _debug_recordCount: records.length,
            },
        },
    ];
}

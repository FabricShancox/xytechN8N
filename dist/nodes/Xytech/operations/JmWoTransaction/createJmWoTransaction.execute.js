"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateJmWoTransaction = execCreateJmWoTransaction;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const normalize_1 = require("../../utils/parameters/normalize");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const safe_1 = require("../../utils/parameters/safe");
/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` into a flat map */
function mergeInlineFields(collection, key = 'field') {
    const out = {};
    if (!collection || typeof collection !== 'object')
        return out;
    const items = (collection[key] ?? []);
    for (const it of items) {
        if (!it)
            continue;
        const name = it.name ?? it.field; // cope with either property
        const value = it.value;
        if (name)
            out[name] = value;
    }
    return out;
}
/** Merge a fixedCollection of `{ field: [{ name, value }, ...] }` for free-form custom fields */
function mergeCustomFields(collection) {
    return mergeInlineFields(collection, 'field');
}
/** Normalize setup/bumper fields on a record map in-place and return it */
function normalizeSetupAndBumper(map) {
    const rawSetup = map.setup_time;
    const rawBumper = map.bumper_time;
    if (rawSetup !== undefined) {
        const norm = (0, normalize_1.normalizeDurationString)((0, safe_1.toStringSafe)(rawSetup));
        if (norm)
            map.setup_time = norm;
        else
            delete map.setup_time;
    }
    if (rawBumper !== undefined) {
        const norm = (0, normalize_1.normalizeDurationString)((0, safe_1.toStringSafe)(rawBumper));
        if (norm)
            map.bumper_time = norm;
        else
            delete map.bumper_time;
    }
    return map;
}
async function execCreateJmWoTransaction(i) {
    // 1) Parent WO (safe)
    const woNoSeq = (0, safe_1.toStringSafe)(this.getNodeParameter('wo_no_seq', i));
    if (!woNoSeq) {
        throw new Error('Work Order No Seq (wo_no_seq) is required.');
    }
    // 2) Request-level headers
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    // 3) Multi-record collection (preferred)
    const txRoot = this.getNodeParameter('transactions', i, {}) || {};
    const txs = txRoot.transaction;
    const records = [];
    if (Array.isArray(txs) && txs.length) {
        for (const t of txs) {
            const resourceCode = (0, safe_1.toStringSafe)(t?.resource_code);
            if (!resourceCode)
                continue;
            // per-record additional/custom fields
            const perRecordSchema = mergeInlineFields(t.recordAdditionalFields);
            const perRecordCustom = (t.recordAddCustomFields
                ? mergeCustomFields(t.recordCustomFields)
                : {});
            // Normalize duration-like fields if present on this record’s schema/custom bundle
            normalizeSetupAndBumper(perRecordSchema);
            normalizeSetupAndBumper(perRecordCustom);
            const rec = {
                resource_code: { resource_code: resourceCode },
                ...((0, safe_1.toStringSafe)(t.group_code) ? { group_code: (0, safe_1.toStringSafe)(t.group_code) } : {}),
                ...perRecordSchema,
                ...perRecordCustom,
            };
            records.push(rec);
        }
    }
    else {
        // 4) Fallback single record (legacy)
        const resourceCode = (0, safe_1.toStringSafe)(this.getNodeParameter('resource_code', i, ''));
        const groupCode = (0, safe_1.toStringSafe)(this.getNodeParameter('group_code', i, ''));
        if (!resourceCode) {
            throw new Error('Resource Code is required (either add a Transaction or set the single Resource Code).');
        }
        // If you’ve exposed top-level additional/custom fields for the fallback path:
        const useCustom = this.getNodeParameter('useCustomFields', i, false);
        const schemaExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
        const customExtras = useCustom ? fieldExtraction_1.extractFieldsToMap.call(this, i, 'customFields', 'name') : {};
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
    const body = { jm_wo_transaction: records };
    // 5) Endpoint (nested route)
    const endpoint = `/JmWoTransaction/wo_no_seq=${encodeURIComponent(woNoSeq)}/jm_wo_transaction`;
    // 6) Execute
    const created = await transport_1.xytechRequest.call(this, 'POST', endpoint, body, undefined, undefined, headers);
    return [
        {
            json: {
                ...created,
                // DEBUG (uncomment while iterating)
                // _debug_endpoint: endpoint,
                // _debug_headers: headers,
                // _debug_body: body,
                // _debug_recordCount: records.length,
            },
        },
    ];
}

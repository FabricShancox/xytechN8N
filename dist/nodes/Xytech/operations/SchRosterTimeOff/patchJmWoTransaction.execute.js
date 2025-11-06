"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchJmWoTransaction = execPatchJmWoTransaction;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const normalize_1 = require("../../utils/parameters/normalize");
/** Merge a fixedCollection “Fields to Update” into a flat map.
 * Expects structure like:
 *  recordFieldsToUpdate: { field: [{ field: 'row_display', value: '...' }, ...] }
 */
function mergeRecordFieldsToUpdate(collection) {
    const out = {};
    if (!collection || typeof collection !== 'object')
        return out;
    // In createFieldsToUpdateParameter the inner list name is "field"
    const items = (collection.field ?? []);
    for (const it of items) {
        if (!it)
            continue;
        const name = it.field;
        const value = it.value;
        if (name)
            out[name] = value;
    }
    return out;
}
/** Merge custom fields fixedCollection:
 * recordCustomFields: { field: [{ name: 'some_key', value: '...' }, ...] }
 */
function mergeRecordCustomFields(collection) {
    const out = {};
    if (!collection || typeof collection !== 'object')
        return out;
    const items = (collection.field ?? []);
    for (const it of items) {
        if (!it)
            continue;
        const name = it.name;
        const value = it.value;
        if (name)
            out[name] = value;
    }
    return out;
}
/** Normalize setup/bumper time if present on the record map (in-place) */
function normalizeDurationFieldsOn(record) {
    if (Object.prototype.hasOwnProperty.call(record, 'setup_time')) {
        const v = record.setup_time;
        const norm = v !== undefined ? (0, normalize_1.normalizeDurationString)(v) : undefined;
        if (norm !== undefined && norm !== '') {
            record.setup_time = norm;
        }
        else {
            delete record.setup_time;
        }
    }
    if (Object.prototype.hasOwnProperty.call(record, 'bumper_time')) {
        const v = record.bumper_time;
        const norm = v !== undefined ? (0, normalize_1.normalizeDurationString)(v) : undefined;
        if (norm !== undefined && norm !== '') {
            record.bumper_time = norm;
        }
        else {
            delete record.bumper_time;
        }
    }
}
async function execPatchJmWoTransaction(i) {
    // 1) Parent Work Order key (required for the endpoint)
    const woNoSeq = this.getNodeParameter('wo_no_seq', i);
    if (!woNoSeq || !woNoSeq.trim()) {
        throw new Error('Work Order No Seq (wo_no_seq) is required.');
    }
    // 2) Transactions collection (preferred)
    const txRoot = this.getNodeParameter('transactions', i, {}) || {};
    const txs = txRoot.transaction;
    // 3) Build headers from top-level "customHeaders" (your buildHeaders helper expects params.customHeaders)
    const customHeadersParam = this.getNodeParameter('customHeaders', i, {});
    const headers = (0, headers_1.buildHeaders)({ customHeaders: customHeadersParam });
    headers['Accept'] = headers['Accept'] || 'application/json';
    headers['Content-Type'] = 'application/json-patch+json';
    // 4) Build records per your required PATCH body format
    // {
    //   "jm_wo_transaction": [
    //     { "trx_no": "1253982", "row_display": "SH123", ... },
    //     { "trx_no": "1253981", "row_display": "123SH", ... }
    //   ]
    // }
    const records = [];
    if (Array.isArray(txs) && txs.length) {
        for (const t of txs) {
            const trxNo = String(t.trx_no ?? '').trim();
            if (!trxNo)
                continue;
            // Merge schema-driven fields for this record
            const perRecordSchema = mergeRecordFieldsToUpdate(t.recordFieldsToUpdate);
            // Optional per-record custom fields if toggle is on
            const perRecordCustom = t.recordAddCustomFields ? mergeRecordCustomFields(t.recordCustomFields) : {};
            // Assemble one record
            const rec = {
                trx_no: trxNo, // NOTE: simple scalar for PATCH
                ...perRecordSchema,
                ...perRecordCustom,
            };
            // Normalize duration fields on this record if present
            normalizeDurationFieldsOn(rec);
            records.push(rec);
        }
    }
    else {
        // 5) Fallback: single-record update if no collection provided
        const trxNo = this.getNodeParameter('trx_no', i, '').trim();
        if (!trxNo) {
            throw new Error('Please add at least one Transaction in "Transactions to Update", or provide a fallback single trx_no.');
        }
        // Optional convenience: if you later add top-level “fieldsToUpdate” / customFields for single mode,
        // you can merge them here. For now we just pass the key-only record.
        const single = { trx_no: trxNo };
        normalizeDurationFieldsOn(single);
        records.push(single);
    }
    if (!records.length) {
        throw new Error('No valid transactions to update.');
    }
    // 6) Endpoint for PATCH by parent Work Order
    const endpoint = `/JmWoTransaction/wo_no_seq=${encodeURIComponent(woNoSeq)}`;
    // 7) Execute with full response so you can access headers/status
    const resp = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, { jm_wo_transaction: records }, undefined, undefined, headers, { fullResponse: true });
    const body = resp?.body ?? resp;
    const hdrs = resp?.headers ?? {};
    const statusCode = resp?.statusCode;
    // Normalize to array
    const arr = Array.isArray(body) ? body : [body];
    return arr.map((r) => ({
        json: {
            ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
            data: r,
            meta: {
                wo_no_seq: woNoSeq,
                count: records.length,
                method: 'PATCH',
                headers: hdrs,
                statusCode,
            },
            // Uncomment for troubleshooting:
            // _debug_endpoint: endpoint,
            // _debug_headers: headers,
            // _debug_body: { jm_wo_transaction: records },
        },
    }));
}

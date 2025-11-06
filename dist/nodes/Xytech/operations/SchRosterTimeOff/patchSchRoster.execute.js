"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execPatchSchRosterTimeOff = execPatchSchRosterTimeOff;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const normalize_1 = require("../../utils/parameters/normalize");
/** Merge the schema-backed fixedCollection created by createFieldsToUpdateParameter.
 * Structure:
 *   additionalFields: { field: [{ field: 'row_display', value: '...' }, ...] }
 */
function mergeAdditionalFields(collection) {
    const out = {};
    if (!collection || typeof collection !== 'object')
        return out;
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
/** Merge the custom fields fixedCollection:
 *   customFields: { field: [{ name: 'some_key', value: '...' }, ...] }
 */
function mergeCustomFields(collection) {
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
        if (norm !== undefined && norm !== '')
            record.setup_time = norm;
        else
            delete record.setup_time;
    }
    if (Object.prototype.hasOwnProperty.call(record, 'bumper_time')) {
        const v = record.bumper_time;
        const norm = v !== undefined ? (0, normalize_1.normalizeDurationString)(v) : undefined;
        if (norm !== undefined && norm !== '')
            record.bumper_time = norm;
        else
            delete record.bumper_time;
    }
}
async function execPatchSchRosterTimeOff(i) {
    // 1) Required identifier (single-record)
    const trxNo = String(this.getNodeParameter('trx_no', i, '') ?? '').trim();
    if (!trxNo)
        throw new Error('Transaction No (trx_no) is required.');
    // 2) Headers (description exposes customHeaders at the top level)
    const customHeadersParam = this.getNodeParameter('customHeaders', i, {});
    const headers = (0, headers_1.buildHeaders)({ customHeaders: customHeadersParam });
    headers['Accept'] = headers['Accept'] || 'application/json';
    headers['Content-Type'] = headers['Content-Type'] || 'application/json-patch+json';
    // 3) Merge fields
    const schemaUpdates = mergeAdditionalFields(this.getNodeParameter('additionalFields', i, {}));
    const useCustom = this.getNodeParameter('addCustomFields', i, false);
    const customUpdates = useCustom ? mergeCustomFields(this.getNodeParameter('customFields', i, {})) : {};
    // 4) Build one record and normalize duration-like fields if present
    const record = {
        trx_no: trxNo, // scalar for PATCH body
        ...schemaUpdates,
        ...customUpdates,
    };
    normalizeDurationFieldsOn(record);
    // 5) Body matches spec key
    const body = { jm_wo_transaction: [record] };
    // 6) Endpoint uses trx_no (no wo_no_seq)
    const endpoint = `/SchRosterTimeOff/trx_no=${encodeURIComponent(trxNo)}`;
    // 7) Execute
    const resp = await transport_1.xytechRequest.call(this, 'PATCH', endpoint, body, undefined, undefined, headers, { fullResponse: true });
    const responseBody = resp?.body ?? resp;
    const statusCode = resp?.statusCode;
    const responseHeaders = resp?.headers ?? {};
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

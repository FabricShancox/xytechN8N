"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execHttpOperation = execHttpOperation;
const transport_1 = require("../Xytech/transport");
// Use the correctly-cased utils path and include all helpers
const loadendpoints_1 = require("../../utils/loadendpoints");
function isRecordPath(p) {
    return /\{[^}]+\}/.test(p) || /=\{[^}]+\}/.test(p) || /=/.test(p);
}
// Map document names to Xytech body wrapper keys
const wrapperMap = {
    JmJob: 'jm_job',
    // Add more: JmJobDetail: 'jm_job_detail', ...
};
// Optional: date normalization per document
const dateFieldsByDoc = {
    JmJob: ['date_started'],
    // Add more per doc if needed
};
function toSnakeCase(name) {
    return name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/\s+/g, '_').toLowerCase();
}
function normalizeDateMidnight(value) {
    const d = new Date(value);
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(d.getUTCDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T00:00:00`;
}
function buildEndpoint(document, fields) {
    const segs = [document];
    for (const kv of fields || []) {
        const k = (kv.name || '').trim();
        const v = (kv.value || '').trim();
        if (k && v)
            segs.push(`${k}=${encodeURIComponent(v)}`);
    }
    return `/${segs.join('/')}`;
}
function buildBodyFromCore(document, coreItems, wrapperKey, typeMap) {
    const row = {};
    for (const f of coreItems || []) {
        if (!f?.fieldId)
            continue;
        const key = f.fieldId;
        const hint = typeMap[key];
        let val = f.value;
        if (hint === 'number') {
            if (val !== '' && val !== undefined && val !== null) {
                const n = Number(val);
                if (!Number.isNaN(n))
                    val = n;
            }
        }
        else if (hint === 'boolean') {
            if (typeof val === 'string') {
                const lc = val.toLowerCase();
                if (lc === 'true' || lc === '1' || lc === 'y')
                    val = true;
                else if (lc === 'false' || lc === '0' || lc === 'n')
                    val = false;
            }
        }
        else if (hint === 'dateTime') {
            if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
                val = normalizeDateMidnight(val);
            }
        }
        row[key] = val;
    }
    // normalize any explicitly known date-only fields to midnight
    const dateFields = dateFieldsByDoc[document] || [];
    for (const df of dateFields) {
        if (row[df] && typeof row[df] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row[df])) {
            row[df] = normalizeDateMidnight(String(row[df]));
        }
    }
    // special mapping for status_code -> active (JmJob)
    if (document === 'JmJob' && row.status_code) {
        row.active = row.status_code;
        delete row.status_code;
    }
    return { [wrapperKey]: [row] };
}
async function execHttpOperation(i, returnItems) {
    const endpointParam = this.getNodeParameter('endpoint', i);
    const [endpointRaw, selectedMethodRaw] = (endpointParam || '').split('::');
    const endpoint = endpointRaw || '';
    const selectedMethod = (selectedMethodRaw || '').toUpperCase();
    // Look up allowed methods for this endpoint from Swagger
    const all = (0, loadendpoints_1.loadXytechEndpoints)();
    const found = all.find(e => e.value === endpoint);
    const validMethods = (found?.methods || []).map(m => m.toUpperCase());
    // Choose an effective HTTP method: encoded method if present, otherwise the first valid method (or GET)
    const effectiveMethod = (selectedMethod || validMethods[0] || 'GET');
    // Derive operation purely from the effective method and endpoint shape
    let operation;
    if (effectiveMethod === 'GET') {
        operation = /\{[^}]+}/.test(endpoint) || /=\{[^}]+}/.test(endpoint) ? 'GET_RECORD' : 'GET_LIST';
    }
    else if (effectiveMethod === 'POST') {
        operation = 'POST';
    }
    else if (effectiveMethod === 'PATCH') {
        operation = 'PATCH';
    }
    else if (effectiveMethod === 'DELETE') {
        operation = 'DELETE';
    }
    else {
        operation = 'PUT';
    }
    const document = this.getNodeParameter('document', i);
    // Resolve the correct wrapper key from schema (req schema preferred), with sensible fallbacks
    const wrapperKey = (() => {
        const fromSchema = (0, loadendpoints_1.resolveWrapperKey)(document, endpoint, effectiveMethod);
        if (fromSchema)
            return fromSchema;
        if (wrapperMap[document])
            return wrapperMap[document];
        return toSnakeCase(document);
    })();
    const typeMap = (0, loadendpoints_1.loadFieldTypesForDocument)(document, { endpoint, method: effectiveMethod });
    // fields
    const fields = this.getNodeParameter('fields.field', i, []);
    // Query
    const qs = (this.getNodeParameter('customParams.param', i, []) || [])
        .reduce((acc, p) => { if (p?.key)
        acc[p.key] = p.val ?? ''; return acc; }, {});
    // Headers
    const hdrsCollection = this.getNodeParameter('headers', i, {});
    const headers = (0, transport_1.buildHeaders)(hdrsCollection);
    headers['Accept'] = headers['Accept'] || 'application/json';
    // Endpoint + Operation (with auto-reset if invalid)
    const allowedOps = [];
    const isRecordSig = /\{key\}=\{value\}/.test(found?.signature ?? '');
    if (validMethods.includes('GET'))
        allowedOps.push(isRecordSig ? 'GET_RECORD' : 'GET_LIST');
    if (validMethods.includes('POST'))
        allowedOps.push('POST');
    if (validMethods.includes('PATCH'))
        allowedOps.push('PATCH');
    if (validMethods.includes('DELETE'))
        allowedOps.push('DELETE');
    if (validMethods.includes('PUT'))
        allowedOps.push('PUT');
    let operationAdjustedFrom;
    if (!allowedOps.includes(operation)) {
        operationAdjustedFrom = operation;
        operation = allowedOps[0] ?? 'GET_LIST';
    }
    const method = operation === 'GET_RECORD' || operation === 'GET_LIST' ? 'GET'
        : operation === 'POST' ? 'POST'
            : operation === 'PATCH' ? 'PATCH'
                : operation === 'PUT' ? 'PUT'
                    : 'DELETE';
    // Build final endpoint (support GET Record on collection route via Fields)
    let finalEndpoint = endpoint;
    if (operation === 'GET_RECORD' && !isRecordPath(finalEndpoint)) {
        // Build /{Document}/k=v segments from the UI "fields"
        finalEndpoint = buildEndpoint(document, fields);
    }
    // Body for write methods (mutually exclusive: Core OR Custom JSON)
    let body = undefined;
    if (operation === 'POST' || operation === 'PATCH' || operation === 'PUT') {
        const bodyParam = this.getNodeParameter('body', i, {}) || {};
        const hasCore = !!bodyParam.core;
        const hasCustom = !!bodyParam.custom;
        if (hasCore && hasCustom) {
            throw new Error('Please choose either Body → Core Fields or Body → Custom JSON, not both.');
        }
        if (hasCore) {
            // Core: body.core.field.item[]
            let coreBag = bodyParam.core?.field?.item || [];
            // Merge Date Fields into coreBag so they benefit from the same type+wrapper handling
            const dateBag = (bodyParam.dateFields?.dateField?.item) || [];
            if (Array.isArray(dateBag) && dateBag.length) {
                for (const it of dateBag) {
                    if (it?.fieldId)
                        coreBag.push({ fieldId: it.fieldId, value: it.value });
                }
            }
            body = buildBodyFromCore(document, coreBag, wrapperKey, typeMap);
        }
        else if (hasCustom) {
            // Custom: body.custom.payload (JSON)
            const custom = bodyParam.custom || {};
            body = custom.payload;
        }
        else {
            // no body provided for write operation
            body = undefined;
        }
        headers['Content-Type'] = headers['Content-Type'] || 'application/json';
    }
    try {
        const res = await transport_1.xytechRequest.call(this, method, finalEndpoint, body, qs, undefined, headers);
        const statusCode = (res && typeof res.statusCode === 'number') ? res.statusCode : undefined;
        returnItems.push({
            json: {
                ok: true,
                document,
                operation,
                ...(operationAdjustedFrom ? { operationAdjustedFrom } : {}),
                endpoint: finalEndpoint,
                statusCode: statusCode ?? (res ? undefined : 204),
                request: { method, url: finalEndpoint, headers, qs, body },
                response: res ?? { status: 204, message: 'No Content' },
            },
        });
    }
    catch (err) {
        const statusCode = err?.statusCode ?? err?.response?.status ?? undefined;
        const responseBody = err?.response?.body ?? err?.body ?? undefined;
        returnItems.push({
            json: {
                ok: false,
                document,
                operation,
                endpoint: finalEndpoint,
                request: { method, url: finalEndpoint, headers, qs, body },
                error: {
                    message: String(err?.message ?? err),
                    statusCode,
                    response: responseBody,
                },
            },
        });
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetSchResource = execGetSchResource;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const SchResource_fields_1 = require("../../schemas/SchResource.fields");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetSchResource(i) {
    // 1) Identifier
    const resourceCode = this.getNodeParameter('resource_code', i);
    if (!resourceCode || !resourceCode.trim()) {
        throw new Error('Resource Code (resource_code) is required.');
    }
    // 2) Grouped get-record params (alternate/null handling, result columns, custom headers/qs)
    const gp = this.getNodeParameter('getRecordParameters', i, {}) || {};
    const RESOURCE_KEY = 'sch_resource';
    const VALID_FIELDS_SET = new Set(SchResource_fields_1.schResourceFields);
    // 3) Query string base
    const qs = {};
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // 4) Result columns via builder first (grouped → top-level fallback)
    let rc = parameters_1.buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, 'getRecordParameters.');
    if (!rc)
        rc = parameters_1.buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, '');
    // Also capture mode/custom (for debug)
    let rcMode;
    try {
        rcMode = this.getNodeParameter('getRecordParameters.resultColumnsMode', i, undefined);
    }
    catch { /* ignore */ }
    if (!rcMode) {
        try {
            rcMode = this.getNodeParameter('resultColumnsMode', i, undefined);
        }
        catch { /* ignore */ }
    }
    let rcCustomGroup;
    try {
        rcCustomGroup = this.getNodeParameter('getRecordParameters.resultColumnsCustom', i, undefined);
    }
    catch { /* ignore */ }
    let rcCustomTop;
    try {
        rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined);
    }
    catch { /* ignore */ }
    // Fallback to custom JSON if builder produced nothing
    if (!rc) {
        const candidate = rcCustomGroup ?? rcCustomTop;
        if (candidate !== undefined && candidate !== null && candidate !== '') {
            let s;
            if (typeof candidate === 'object') {
                try {
                    s = JSON.stringify(candidate);
                }
                catch { /* ignore */ }
            }
            else {
                s = String(candidate);
                // If it looks URL-encoded, decode first
                if (/%7B|%5B/i.test(s)) {
                    try {
                        s = decodeURIComponent(s);
                    }
                    catch { /* ignore */ }
                }
            }
            if (s)
                rc = s;
        }
    }
    // Pick a single parameter name for RC; default for record endpoints = resultColumns
    let rcParamName;
    try {
        rcParamName = this.getNodeParameter('getRecordParameters.resultColumnsParamName', i, undefined);
    }
    catch { /* ignore */ }
    if (!rcParamName) {
        try {
            rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined);
        }
        catch { /* ignore */ }
    }
    rcParamName = (rcParamName && String(rcParamName).trim()) || 'resultColumns';
    if (rc) {
        qs[rcParamName] = rc;
        // Clean up legacy aliases to avoid duplication
        delete qs.resultcolumns;
        delete qs.fields;
        delete qs.select;
        if (rcParamName !== 'resultColumns')
            delete qs.resultColumns;
    }
    // 5) Apply any ad-hoc custom query params the user added
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 6) Headers (includes SaveArgument + custom headers via your UI)
    const headers = (0, headers_1.buildHeaders)(gp);
    // 7) Endpoint (record)
    const endpoint = `/SchResource/resource_code=${encodeURIComponent(resourceCode)}`;
    // 8) Human-readable full URL for debug
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // 9) Execute request
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
    // 10) Normalize output (transport returns parsed body)
    const body = Array.isArray(res) ? res : [res];
    return body.map((r) => ({
        json: {
            ...r,
            // DEBUG (uncomment as needed)
            // _debug_requestUrl: fullUrl,
            // _debug_resultColumnsRaw: rc ?? null,
            // _debug_rcParamName: rcParamName,
            // _debug_qs: qs,
            // _debug_rcMode: rcMode ?? null,
            // _debug_customGroup: rcCustomGroup ?? null,
            // _debug_customTop: rcCustomTop ?? null,
        },
    }));
}

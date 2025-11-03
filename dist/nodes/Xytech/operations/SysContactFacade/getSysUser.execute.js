"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execGetSysUser = execGetSysUser;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const SysUser_fields_1 = require("../../schemas/SysUser.fields");
const parameters_1 = require("../../utils/parameters");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
async function execGetSysUser(i) {
    // 1) Identifier — prefer user_id, allow fallback to list_id if your description supports it
    let userId;
    try {
        userId = this.getNodeParameter('user_id', i) || undefined;
    }
    catch { }
    if (!userId) {
        try {
            userId = this.getNodeParameter('list_id', i) || undefined;
        }
        catch { }
    }
    if (!userId || !userId.trim()) {
        throw new Error('User ID (user_id) is required.');
    }
    // 2) Grouped get-record params (alternate/null handling, result columns, custom headers/qs)
    const gp = this.getNodeParameter('getRecordParameters', i, {}) || {};
    const RESOURCE_KEY = 'sys_user';
    const VALID_FIELDS_SET = new Set(SysUser_fields_1.sysUserFields);
    // 3) Query string base
    const qs = {};
    qs.alternatekeyhandling = (0, parameters_1.mapIncludeIgnore)(gp.alternatekeyhandling);
    qs.nullvaluehandling = (0, parameters_1.mapIncludeIgnore)(gp.nullvaluehandling);
    // 4) Result columns via builder first (grouped → top-level fallback)
    let rc = parameters_1.buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, 'getRecordParameters.');
    if (!rc)
        rc = parameters_1.buildResultColumnsRecord.call(this, i, RESOURCE_KEY, VALID_FIELDS_SET, '');
    // Capture mode/custom for debugging
    let rcMode;
    try {
        rcMode = this.getNodeParameter('getRecordParameters.resultColumnsMode', i, undefined);
    }
    catch { }
    if (!rcMode) {
        try {
            rcMode = this.getNodeParameter('resultColumnsMode', i, undefined);
        }
        catch { }
    }
    let rcCustomGroup;
    try {
        rcCustomGroup = this.getNodeParameter('getRecordParameters.resultColumnsCustom', i, undefined);
    }
    catch { }
    let rcCustomTop;
    try {
        rcCustomTop = this.getNodeParameter('resultColumnsCustom', i, undefined);
    }
    catch { }
    // Fallback to custom JSON if builder produced nothing
    if (!rc) {
        const candidate = rcCustomGroup ?? rcCustomTop;
        if (candidate !== undefined && candidate !== null && candidate !== '') {
            let s;
            if (typeof candidate === 'object') {
                try {
                    s = JSON.stringify(candidate);
                }
                catch { }
            }
            else {
                s = String(candidate);
                if (/%7B|%5B/i.test(s)) {
                    try {
                        s = decodeURIComponent(s);
                    }
                    catch { }
                }
            }
            if (s)
                rc = s;
        }
    }
    // Pick parameter name for RC (default = resultColumns)
    let rcParamName;
    try {
        rcParamName = this.getNodeParameter('getRecordParameters.resultColumnsParamName', i, undefined);
    }
    catch { }
    if (!rcParamName) {
        try {
            rcParamName = this.getNodeParameter('resultColumnsParamName', i, undefined);
        }
        catch { }
    }
    rcParamName = (rcParamName && String(rcParamName).trim()) || 'resultColumns';
    if (rc) {
        qs[rcParamName] = rc;
        delete qs.resultcolumns;
        delete qs.fields;
        delete qs.select;
        if (rcParamName !== 'resultColumns')
            delete qs.resultColumns;
    }
    // 5) Apply ad-hoc custom query params
    (0, parameters_1.applyCustomParams)(gp, qs);
    // 6) Headers
    const headers = (0, headers_1.buildHeaders)(gp);
    // 7) Endpoint (record)
    const endpoint = `/SysUser/user_id=${encodeURIComponent(userId)}`;
    // 8) Full URL (debug)
    const fullUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, qs);
    // 9) Execute
    const res = await transport_1.xytechRequest.call(this, 'GET', endpoint, undefined, qs, undefined, headers);
    // 10) Normalize output
    const body = Array.isArray(res) ? res : [res];
    return body.map((r) => ({
        json: {
            ...r,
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

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execCreateSysContactCompany = execCreateSysContactCompany;
const transport_1 = require("../../transport");
const headers_1 = require("../../utils/headers");
const fieldExtraction_1 = require("../../utils/parameters/fieldExtraction");
const safe_1 = require("../../utils/parameters/safe");
const debugUrlBuilder_1 = require("../../utils/transport/debugUrlBuilder");
function mergeFixedCollectionToMap(coll, entryGroupKey) {
    const out = {};
    if (!coll || typeof coll !== 'object')
        return out;
    const entries = (coll[entryGroupKey] ?? []);
    for (const e of entries) {
        const key = (0, safe_1.toStringSafe)(e.name ?? e.field);
        if (!key)
            continue;
        out[key] = e.value;
    }
    return out;
}
function coerceNumberIfNumeric(raw) {
    const s = (0, safe_1.toStringSafe)(raw);
    if (!s)
        return undefined;
    if (/^-?\d+(\.\d+)?$/.test(s))
        return Number(s);
    return s;
}
async function execCreateSysContactCompany(i) {
    const companyName = (0, safe_1.toStringSafe)(this.getNodeParameter('company_name', i, ''));
    if (!companyName)
        throw new Error('Company Name (company_name) is required.');
    const listIdParam = (0, safe_1.toStringSafe)(this.getNodeParameter('list_id', i, ''));
    const displayName = (0, safe_1.toStringSafe)(this.getNodeParameter('display_name', i, ''));
    const createCustomer = this.getNodeParameter('createCustomerProfile', i, true);
    const createVendor = this.getNodeParameter('createVendorProfile', i, false);
    const gp = this.getNodeParameter('createParameters', i, {}) || {};
    const headers = (0, headers_1.buildHeaders)(gp);
    if (!headers['Content-Type'])
        headers['Content-Type'] = 'application/json';
    if (!headers['Accept'])
        headers['Accept'] = 'application/json';
    // Company-level extras (supports schema-based and manual fixedCollection)
    let companyExtras = {};
    try {
        companyExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'additionalFields', 'field');
    }
    catch { }
    try {
        const manualExtras = mergeFixedCollectionToMap(this.getNodeParameter('additionalFields', i, {}) || {}, 'field');
        companyExtras = { ...companyExtras, ...manualExtras };
    }
    catch { }
    const effectiveListId = (listIdParam ? listIdParam.toUpperCase() : '-1');
    const record = {
        // object wrapper for list_id per your latest samples
        list_id: { list_id: effectiveListId },
        list_type: 'C',
        company_name: companyName,
        ...(displayName ? { display_name: displayName } : {}),
        // include flags
        include_employee: 'N',
        include_resource: 'N',
        include_user: 'N',
        include_customer: createCustomer ? 'Y' : 'N',
        include_vendor: createVendor ? 'Y' : 'N',
        // extras
        ...companyExtras,
    };
    // ---- ar_customer (Customer Profile) ----
    if (createCustomer) {
        // Prefer nested path (customerProfile.term_no); fallback to root-level term_no if present
        let termNoRaw;
        try {
            termNoRaw = this.getNodeParameter('customerProfile.term_no', i);
        }
        catch { }
        if (termNoRaw === undefined) {
            try {
                termNoRaw = this.getNodeParameter('term_no', i);
            }
            catch { }
        }
        // Extras from new group and legacy control
        const customerProfile = this.getNodeParameter('customerProfile', i, {}) || {};
        const arCustExtrasNew = mergeFixedCollectionToMap(customerProfile.additional_fields || {}, 'field');
        let arCustExtrasOld = {};
        try {
            arCustExtrasOld = fieldExtraction_1.extractFieldsToMap.call(this, i, 'customerAdditionalFields', 'field');
        }
        catch { }
        try {
            const manualOld = mergeFixedCollectionToMap(this.getNodeParameter('customerAdditionalFields', i, {}) || {}, 'field');
            arCustExtrasOld = { ...arCustExtrasOld, ...manualOld };
        }
        catch { }
        const arCustomerMerged = { ...arCustExtrasNew, ...arCustExtrasOld };
        const effectiveCustId = (effectiveListId || '-1').toUpperCase();
        const arCustomerEntry = {
            cust_id: { cust_id: effectiveCustId },
            ...(termNoRaw !== undefined ? { term_no: coerceNumberIfNumeric(termNoRaw) } : {}),
            ...arCustomerMerged,
            ar_customer_default: [
                {
                    cust_id: { cust_id: effectiveCustId },
                },
            ],
        };
        record.ar_customer = [arCustomerEntry];
    }
    // ---- ap_vendor (Vendor Profile) ----
    if (createVendor) {
        // Prefer flat root-level fields (like customer), but accept legacy vendorProfile.* as fallback.
        // Default to 1 if omitted.
        let vendorTermNoRaw;
        let apAccountNoRaw;
        try {
            vendorTermNoRaw = this.getNodeParameter('vendor_term_no', i, 1);
        }
        catch { }
        try {
            apAccountNoRaw = this.getNodeParameter('ap_account_no', i, 1);
        }
        catch { }
        // Legacy fallback (if you still have old UIs calling vendorProfile.*)
        if (vendorTermNoRaw === undefined || vendorTermNoRaw === null) {
            try {
                vendorTermNoRaw = this.getNodeParameter('vendorProfile.term_no', i, 1);
            }
            catch { }
        }
        if (apAccountNoRaw === undefined || apAccountNoRaw === null) {
            try {
                apAccountNoRaw = this.getNodeParameter('vendorProfile.ap_account_no', i, 1);
            }
            catch { }
        }
        const coerceNum = (v) => {
            const n = Number(v);
            return Number.isFinite(n) ? n : 1;
        };
        // (Optional) Additional vendor extras, if you still expose them
        let vendorExtras = {};
        try {
            vendorExtras = fieldExtraction_1.extractFieldsToMap.call(this, i, 'vendorAdditionalFields', 'field');
        }
        catch { }
        try {
            const manualVendor = mergeFixedCollectionToMap(this.getNodeParameter('vendorAdditionalFields', i, {}) || {}, 'field');
            vendorExtras = { ...vendorExtras, ...manualVendor };
        }
        catch { }
        // vend_id uses the uppercased list_id (you already uppercased effectiveListId earlier)
        const apVendorEntry = {
            vend_id: effectiveListId,
            term_no: { term_no: coerceNum(vendorTermNoRaw) },
            ap_account_no: { ap_account_no: coerceNum(apAccountNoRaw) },
            ...vendorExtras,
        };
        record.ap_vendor = [apVendorEntry];
    }
    const body = { sys_phone_list: [record] };
    const endpoint = '/SysContactFacade';
    const requestUrl = await debugUrlBuilder_1.getFullDebugUrl.call(this, endpoint, {});
    try {
        const resp = await transport_1.xytechRequest.call(this, 'POST', endpoint, body, undefined, 60000, headers, { fullResponse: true });
        const responseBody = resp?.body ?? null;
        const responseHeaders = resp?.headers ?? {};
        const statusCode = resp?.statusCode;
        return [
            {
                json: {
                    ok: statusCode ? statusCode >= 200 && statusCode < 300 : true,
                    data: responseBody,
                    meta: { statusCode, headers: responseHeaders },
                    _debug: {
                        requestUrl,
                        requestHeaders: headers,
                        requestBody: body,
                        responseHeaders,
                        responseStatus: statusCode,
                        rawResponse: resp,
                    },
                },
            },
        ];
    }
    catch (err) {
        const eResp = err?.response || {};
        return [
            {
                json: {
                    ok: false,
                    error: String(err?.message || 'Request failed'),
                    meta: {
                        statusCode: eResp?.statusCode,
                        headers: eResp?.headers ?? {},
                    },
                    _debug: {
                        requestUrl,
                        requestHeaders: headers,
                        requestBody: body,
                        responseHeaders: eResp?.headers ?? {},
                        responseStatus: eResp?.statusCode,
                        responseBody: eResp?.body ?? null,
                        stack: err?.stack,
                    },
                },
            },
        ];
    }
}

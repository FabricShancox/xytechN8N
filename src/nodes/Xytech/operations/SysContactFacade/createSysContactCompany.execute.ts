// src/nodes/Xytech/operations/SysContactFacade/createSysContactCompany.execute.ts
import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xytechRequest } from '../../transport';
import { buildHeaders } from '../../utils/headers';
import { extractFieldsToMap } from '../../utils/parameters/fieldExtraction';
import { toStringSafe } from '../../utils/parameters/safe';
import { getFullDebugUrl } from '../../utils/transport/debugUrlBuilder';

function mergeFixedCollectionToMap(coll: any, entryGroupKey: string): IDataObject {
  const out: IDataObject = {};
  if (!coll || typeof coll !== 'object') return out;
  const entries = (coll[entryGroupKey] ?? []) as Array<{ name?: string; field?: string; value?: any }>;
  for (const e of entries) {
    const key = toStringSafe((e as any).name ?? (e as any).field);
    if (!key) continue;
    out[key] = (e as any).value;
  }
  return out;
}

function coerceNumberIfNumeric(raw: unknown): number | string | undefined {
  const s = toStringSafe(raw);
  if (!s) return undefined;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

export async function execCreateSysContactCompany(
  this: IExecuteFunctions,
  i: number,
): Promise<INodeExecutionData[]> {
  const companyName = toStringSafe(this.getNodeParameter('company_name', i, ''));
  if (!companyName) throw new Error('Company Name (company_name) is required.');

  const listIdParam = toStringSafe(this.getNodeParameter('list_id', i, ''));
  const displayName = toStringSafe(this.getNodeParameter('display_name', i, ''));
  const createCustomer = this.getNodeParameter('createCustomerProfile', i, true) as boolean;
  const createVendor = this.getNodeParameter('createVendorProfile', i, false) as boolean;

  const gp = (this.getNodeParameter('createParameters', i, {}) as IDataObject) || {};
  const headers = buildHeaders(gp) as Record<string, string>;
  if (!headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (!headers['Accept']) headers['Accept'] = 'application/json';

  // Company-level extras (supports schema-based and manual fixedCollection)
  let companyExtras: IDataObject = {};
  try {
    companyExtras = extractFieldsToMap.call(this, i, 'additionalFields', 'field');
  } catch {}
  try {
    const manualExtras = mergeFixedCollectionToMap(
      (this.getNodeParameter('additionalFields', i, {}) as IDataObject) || {},
      'field',
    );
    companyExtras = { ...companyExtras, ...manualExtras };
  } catch {}

  const effectiveListId = listIdParam || '-1';

  const record: IDataObject = {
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
    let termNoRaw: unknown;
    try { termNoRaw = this.getNodeParameter('customerProfile.term_no', i); } catch {}
    if (termNoRaw === undefined) {
      try { termNoRaw = this.getNodeParameter('term_no', i); } catch {}
    }

    // Extras from new group and legacy control
    const customerProfile = (this.getNodeParameter('customerProfile', i, {}) as IDataObject) || {};
    const arCustExtrasNew = mergeFixedCollectionToMap(
      (customerProfile as any).additional_fields || {},
      'field',
    );

    let arCustExtrasOld: IDataObject = {};
    try {
      arCustExtrasOld = extractFieldsToMap.call(this, i, 'customerAdditionalFields', 'field');
    } catch {}
    try {
      const manualOld = mergeFixedCollectionToMap(
        (this.getNodeParameter('customerAdditionalFields', i, {}) as IDataObject) || {},
        'field',
      );
      arCustExtrasOld = { ...arCustExtrasOld, ...manualOld };
    } catch {}

    const arCustomerMerged: IDataObject = { ...arCustExtrasNew, ...arCustExtrasOld };

    const effectiveCustId = effectiveListId || '-1';
    const arCustomerEntry: IDataObject = {
      cust_id: { cust_id: effectiveCustId },
      ...(termNoRaw !== undefined ? { term_no: coerceNumberIfNumeric(termNoRaw) } : {}),
      ...arCustomerMerged,
      ar_customer_default: [
        {
          cust_id: { cust_id: effectiveCustId },
        },
      ],
    };

    (record as any).ar_customer = [arCustomerEntry];
  }

  // ---- ap_vendor (Vendor Profile) ----
  if (createVendor) {
    // Required vendor fields from nested vendorProfile.*
    let vendorTermNoRaw: unknown;
    let apAccountNoRaw: unknown;
    try { vendorTermNoRaw = this.getNodeParameter('vendorProfile.term_no', i); } catch {}
    try { apAccountNoRaw = this.getNodeParameter('vendorProfile.ap_account_no', i); } catch {}

    if (vendorTermNoRaw === undefined || apAccountNoRaw === undefined) {
      throw new Error('Vendor profile enabled, but required fields "vendorProfile.term_no" and "vendorProfile.ap_account_no" were not provided.');
    }

    // Merge vendorAdditionalFields
    let vendorExtras: IDataObject = {};
    try {
      vendorExtras = extractFieldsToMap.call(this, i, 'vendorAdditionalFields', 'field');
    } catch {}
    try {
      const manualVendor = mergeFixedCollectionToMap(
        (this.getNodeParameter('vendorAdditionalFields', i, {}) as IDataObject) || {},
        'field',
      );
      vendorExtras = { ...vendorExtras, ...manualVendor };
    } catch {}

    // vend_id is a plain string "-1" per your sample; term_no & ap_account_no are object-wrapped
    const apVendorEntry: IDataObject = {
      vend_id: '-1',
      term_no: { term_no: coerceNumberIfNumeric(vendorTermNoRaw) },
      ap_account_no: { ap_account_no: coerceNumberIfNumeric(apAccountNoRaw) },
      ...vendorExtras,
    };

    (record as any).ap_vendor = [apVendorEntry];
  }

  const body: IDataObject = { sys_phone_list: [record] };
  const endpoint = '/SysContactFacade';
  const requestUrl = await getFullDebugUrl.call(this, endpoint, {} as IDataObject);

  try {
    const resp = await xytechRequest.call(
      this,
      'POST',
      endpoint,
      body,
      undefined,
      60000,
      headers,
      { fullResponse: true },
    );

    const responseBody = (resp as any)?.body ?? null;
    const responseHeaders = (resp as any)?.headers ?? {};
    const statusCode = (resp as any)?.statusCode;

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
  } catch (err: any) {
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
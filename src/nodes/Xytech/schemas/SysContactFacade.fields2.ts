// src/nodes/Xytech/schemas/SysContactFacade.fields.ts
import SysContactFacadeSpec from '../../../../api-specs/AllSwaggerJson/SysContactFacade_v2.json';
import { createResourceSchemaUtils } from '../utils/schemaFactory';

/**
 * SysContactFacade (v2)
 * POST /SysContactFacade
 * Top-level resource: sys_phone_list
 * Nested resources we also need field options for:
 *  - sys_user
 *  - ar_customer
 *  - ap_vendor   ← (note: AP, not AR)
 */

// Paths & keys
const POST_PATH = '/SysContactFacade';
const ROOT_RESOURCE = 'sys_phone_list';

// Common fallbacks
const ROOT_FALLBACK_FIELDS = ['list_id', 'external_key'];
const USER_FALLBACK_FIELDS = ['user_id'];
const CUST_FALLBACK_FIELDS = ['cust_id', 'term_no'];
const VEND_FALLBACK_FIELDS = ['vend_id', 'term_no', 'ap_account_no'];

// ---------- Root: sys_phone_list ----------
const {
  resourceFields: rootFields,
  fieldsCsv: rootFieldsCsv,
  fieldOptions: rootFieldOptionsFnUnfiltered, // original fn
  schemaObject: rootSchemaObject,
  schemaProperties: rootSchemaProps,
} = createResourceSchemaUtils(SysContactFacadeSpec, ROOT_RESOURCE, ROOT_FALLBACK_FIELDS, POST_PATH);

// Prefixes to exclude
const EXCLUDE_PREFIXES = ['SYSPHONELIST_', 'employee_', 'resource_'];

/**
 * Permanently filter root options — case-insensitive prefix match
 */
function filterRootOptions<T extends { name: string; value: string }>(opts: T[]): T[] {
  const lower = (s: string) => s.toLowerCase();
  return opts.filter(o => !EXCLUDE_PREFIXES.some(p => lower(o.name).startsWith(lower(p))));
}

/**
 * Wrap the factory fn to *always* return filtered results.
 */
export const sysContactFieldOptionsFn = (): { name: string; value: string }[] => {
  const unfiltered = rootFieldOptionsFnUnfiltered();
  const filtered = filterRootOptions(unfiltered);
  // For visibility in dev mode
  if (process.env.NODE_ENV === 'development') {
    console.log(
      `[SysContactFacade.fields] Filtered sys_phone_list fields (${filtered.length}/${unfiltered.length})`
    );
  }
  return filtered;
};

// Export the materialized filtered array as well
export const sysContactFieldOptions = sysContactFieldOptionsFn();

// Keep your other exports unchanged
export const sysContactFields = rootFields;
export const sysContactFieldsCsv = rootFieldsCsv;
export const sysContactSchemaObject = rootSchemaObject;
export const sysContactSchemaProperties = rootSchemaProps;
// ---------- Nested: sys_user ----------
const {
  fieldOptions: _sysUserFieldOptionsFn,
  resourceFields: sysUserFields,
  schemaProperties: sysUserSchemaProps,
} = createResourceSchemaUtils(SysContactFacadeSpec, 'sys_user', USER_FALLBACK_FIELDS, POST_PATH);

export const sysUserFieldOptionsFn = _sysUserFieldOptionsFn;
export const sysUserFieldOptions = _sysUserFieldOptionsFn(); // array
export const sysUserFieldsList = sysUserFields;
export const sysUserSchemaProperties = sysUserSchemaProps;

// ---------- Nested: ar_customer ----------
const {
  fieldOptions: _arCustomerFieldOptionsFn,
  resourceFields: arCustomerFields,
  schemaProperties: arCustomerSchemaProps,
} = createResourceSchemaUtils(SysContactFacadeSpec, 'ar_customer', CUST_FALLBACK_FIELDS, POST_PATH);

export const arCustomerFieldOptionsFn = _arCustomerFieldOptionsFn;
export const arCustomerFieldOptions = _arCustomerFieldOptionsFn(); // array
export const arCustomerFieldsList = arCustomerFields;
export const arCustomerSchemaProperties = arCustomerSchemaProps;

// ---------- Nested: ap_vendor (AP, not AR) ----------
const {
  fieldOptions: _apVendorFieldOptionsFn,
  resourceFields: apVendorFields,
  schemaProperties: apVendorSchemaProps,
} = createResourceSchemaUtils(SysContactFacadeSpec, 'ap_vendor', VEND_FALLBACK_FIELDS, POST_PATH);

export const apVendorFieldOptionsFn = _apVendorFieldOptionsFn;
export const apVendorFieldOptions = _apVendorFieldOptionsFn(); // array
export const apVendorFieldsList = apVendorFields;
export const apVendorSchemaProperties = apVendorSchemaProps;

// ---- Dev-time sanity checks (set NODE_ENV=development) ----
function peek<T>(arr: T[], n = 8): T[] {
  return Array.isArray(arr) ? arr.slice(0, n) : [];
}
function assertNonEmpty(name: string, value: unknown) {
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`[SysContactFacade.fields] ${name} is empty or not an array`);
  }
}
function assertOptionShape(name: string, value: Array<{ name?: unknown; value?: unknown }>) {
  const bad = value.find((o) => typeof o?.name !== 'string' || typeof o?.value !== 'string');
  if (bad) throw new Error(`[SysContactFacade.fields] ${name} has invalid option: ${JSON.stringify(bad)}`);
}

if (process.env.NODE_ENV === 'development') {
  try {
    const rootOpts = sysContactFieldOptionsFn(); // filtered function form
    const userOpts = sysUserFieldOptions;        // array form
    const custOpts = arCustomerFieldOptions;     // array form
    const vendOpts = apVendorFieldOptions;       // array form

    assertNonEmpty('sys_phone_list options', rootOpts);
    assertNonEmpty('sys_user options', userOpts);
    assertNonEmpty('ar_customer options', custOpts);
    assertNonEmpty('ap_vendor options', vendOpts);

    assertOptionShape('sys_phone_list options', rootOpts);
    assertOptionShape('sys_user options', userOpts);
    assertOptionShape('ar_customer options', custOpts);
    assertOptionShape('ap_vendor options', vendOpts);

    // eslint-disable-next-line no-console
    console.log('[SysContactFacade.fields] ✅ options present (filtered root):', {
      sys_phone_list_count: rootOpts.length,
      sys_user_count: userOpts.length,
      ar_customer_count: custOpts.length,
      ap_vendor_count: vendOpts.length,
      sys_phone_list_sample: peek(rootOpts).map((o) => o.name),
      sys_user_sample: peek(userOpts).map((o) => o.name),
      ar_customer_sample: peek(custOpts).map((o) => o.name),
      ap_vendor_sample: peek(vendOpts).map((o) => o.name),
    });

    // Friendly counts
    // eslint-disable-next-line no-console
    console.log('[SysContactFacade.fields] counts:', {
      sys_phone_list: sysContactFields.length,
      sys_user: sysUserFields.length,
      ar_customer: arCustomerFields.length,
      ap_vendor: apVendorFields.length,
    });
  } catch (e) {
    // eslint-disable-next-line no-console
    console.error('[SysContactFacade.fields] ❌ sanity check failed:', e);
  }
}
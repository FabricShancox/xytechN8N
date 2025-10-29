// src/nodes/Xytech/utils/headers/saveArgument.ts
import type { IDataObject } from 'n8n-workflow';

/** String-literal keys we support in SaveArgument */
export type SaveArgKey =
  | 'LoadTemplate'
  | 'LoadChildTemplates'
  | 'LoadServiceTemplate'
  | 'VoidWorkOrder'
  | 'UnVoidWorkOrder'
  | 'ActualizeSelected'
  | 'ActualizeUpdatePhase'
  | 'ActualizeAll'
  | 'Post'
  | 'GroupCode';

/** A SaveArgument payload (object keyed by SaveArgKey) */
export type SaveArgObject = Partial<Record<SaveArgKey, string>>;

/** Build a JSON string for the SaveArgument header from an object */
export function saveArgToHeader(obj: SaveArgObject): string {
  // Clean out undefined/null keys; stringify stable
  const clean: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined && v !== null) clean[k] = String(v);
  }
  return JSON.stringify(clean);
}

/** Merge multiple SaveArgument JSON strings into one header string */
export function mergeSaveArgs(...args: string[]): string {
  const merged: Record<string, string> = {};
  for (const s of args) {
    if (!s) continue;
    try {
      Object.assign(merged, JSON.parse(s));
    } catch {
      // If any arg is malformed, ignore it (callers should validate upstream)
    }
  }
  return JSON.stringify(merged);
}

/** Heuristic: keys that generally require PATCH-style semantics (Xytech RC) */
const PATCH_REQUIRED_KEYS = new Set<SaveArgKey>([
  'VoidWorkOrder',
  'UnVoidWorkOrder',
  'ActualizeSelected',
  'ActualizeAll',
  'Post',
  // 'LoadTemplate' and 'LoadServiceTemplate' may be PATCH in some installs; leave opt-in
]);

/** Decide content-type for this SaveArgument set */
export function contentTypeForSaveArg(headerValue: string): 'application/json' | 'application/json-patch+json' {
  try {
    const obj = JSON.parse(headerValue) as SaveArgObject;
    if (Object.keys(obj).some((k) => PATCH_REQUIRED_KEYS.has(k as SaveArgKey))) {
      return 'application/json-patch+json';
    }
  } catch {
    // Fallback to patch+json if unknown
    return 'application/json-patch+json';
  }
  return 'application/json';
}

/** Apply Accept/Content-Type + SaveArgument header to an existing headers object */
export function applySaveArgumentHeaders(
  headers: IDataObject,
  saveArgHeaderValue: string,
  opts?: { forcePatchContentType?: boolean; accept?: string },
): void {
  const h = headers as Record<string, string>;
  h['Accept'] = opts?.accept ?? h['Accept'] ?? 'application/json';

  const ct = opts?.forcePatchContentType
    ? 'application/json-patch+json'
    : contentTypeForSaveArg(saveArgHeaderValue);

  h['Content-Type'] = ct;
  h['SaveArgument'] = saveArgHeaderValue;
}

/* -------------------- UI Normalization & Resolution -------------------- */

/**
 * Normalizes both the old collection shape and the new fixedCollection shape
 * emitted by the UI into a common structure.
 *
 * Old shape: { action: "loadTemplate", value: "1234", updatePhase: true }
 * New shape: { loadTemplate: { value: "1234" } }
 */
/** UI normalization: include loadChildTemplates for loadTemplate */
export function normalizeSaveArgumentUi(
  input: any,
): { action: string; value?: string; updatePhase?: boolean; loadChildTemplates?: boolean } {
  if (!input || typeof input !== 'object') return { action: 'none' };

  const keys = Object.keys(input);
  if (keys.length === 1 && typeof (input as any)[keys[0]] === 'object') {
    const action = keys[0];
    const inner = (input as any)[action] || {};
    return {
      action,
      value: inner.value,
      updatePhase: inner.updatePhase,
      loadChildTemplates: inner.loadChildTemplates, // <- NEW
    };
  }

  const { action = 'none', value = '', updatePhase = true, loadChildTemplates = false } = input as any;
  return { action, value, updatePhase, loadChildTemplates };
}

/**
 * Resolve a raw UI parameter value into a final SaveArgument header string.
 * This centralizes all action → builder mappings so executors don't need switches.
 */
export function resolveSaveArgumentHeader(input: any): string | undefined {
  const { action, value, updatePhase, loadChildTemplates } = normalizeSaveArgumentUi(input);

  switch (action) {
    case 'loadTemplate': {
      if (!value) return undefined;
      return sa.loadTemplate(String(value), { loadChildTemplates: !!loadChildTemplates });
    }
    case 'loadServiceTemplate': {
      if (!value) return undefined;
      return sa.loadServiceTemplate(String(value));
    }
    case 'actualizeSelected': {
      if (!value) return undefined;
      const list = String(value)
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return sa.actualizeSelected(list, updatePhase !== false);
    }
    case 'actualizeAll': {
      return sa.actualizeAll(updatePhase !== false);
    }
    case 'post': {
      return sa.postTcBatch();
    }
    case 'groupCode': {
      if (!value) return undefined;
      return sa.groupCode(String(value));
    }
    case 'none':
    default:
      return undefined;
  }
}


/* -------------------- Convenience builders -------------------- */

/** Always include LoadChildTemplates (Y/N) when building the header */
export const sa = {
  loadTemplate(templateNo: string, opts?: { loadChildTemplates?: boolean }) {
    return saveArgToHeader({
      LoadTemplate: String(templateNo),
      LoadChildTemplates: opts?.loadChildTemplates ? 'Y' : 'N', // <- ALWAYS present
    });
  },
  loadServiceTemplate(templateNos: string | number | Array<string | number>) {
    const csv = Array.isArray(templateNos) ? templateNos.join(',') : String(templateNos);
    return saveArgToHeader({ LoadServiceTemplate: csv });
  },
  voidWorkOrder(woNoSeq: string) {
    return saveArgToHeader({ VoidWorkOrder: String(woNoSeq) });
  },
  unvoidWorkOrder(woNoSeq: string) {
    return saveArgToHeader({ UnVoidWorkOrder: String(woNoSeq) });
  },
  actualizeSelected(trxNos: Array<string | number>, updatePhase = true) {
    const csv = trxNos.map(String).join(',');
    return saveArgToHeader({
      ActualizeSelected: csv,
      ...(updatePhase ? { ActualizeUpdatePhase: 'Y' } : {}),
    });
  },
  actualizeAll(updatePhase = true) {
    return saveArgToHeader({
      ActualizeAll: '-2',
      ...(updatePhase ? { ActualizeUpdatePhase: 'Y' } : {}),
    });
  },
  postTcBatch() {
    return saveArgToHeader({ Post: '' });
  },
  groupCode(groupCode: string) {
    return saveArgToHeader({ GroupCode: String(groupCode) });
  },
  combine(...args: string[]) {
    return mergeSaveArgs(...args);
  },
};

/* -------------------- Body Effects (Scalable) -------------------- */

/** Body effects remain: loadTemplate adds `wo_template_no` */
export type NormalizedSaveArg = { action: string; value?: string; updatePhase?: boolean; loadChildTemplates?: boolean };

function coerceNumericString(val: unknown): number | string | undefined {
  if (val === undefined || val === null) return undefined;
  const s = String(val).trim();
  if (!s) return undefined;
  return /^\d+$/.test(s) ? Number(s) : s;
}

export function applySaveArgumentBodyEffects(
  resource: string,
  normalized: NormalizedSaveArg,
  record: Record<string, unknown>,
): void {
  const action = normalized?.action;

  if (resource === 'JmWorkOrder') {
    if (action === 'loadTemplate') {
      const coerced = coerceNumericString(normalized.value);
      if (coerced !== undefined) (record as any).wo_template_no = coerced;
    }
  }
}
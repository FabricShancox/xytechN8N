"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sa = void 0;
exports.saveArgToHeader = saveArgToHeader;
exports.mergeSaveArgs = mergeSaveArgs;
exports.contentTypeForSaveArg = contentTypeForSaveArg;
exports.applySaveArgumentHeaders = applySaveArgumentHeaders;
exports.normalizeSaveArgumentUi = normalizeSaveArgumentUi;
exports.resolveSaveArgumentHeader = resolveSaveArgumentHeader;
exports.applySaveArgumentBodyEffects = applySaveArgumentBodyEffects;
/** Build a JSON string for the SaveArgument header from an object */
function saveArgToHeader(obj) {
    // Clean out undefined/null keys; stringify stable
    const clean = {};
    for (const [k, v] of Object.entries(obj)) {
        if (v !== undefined && v !== null)
            clean[k] = String(v);
    }
    return JSON.stringify(clean);
}
/** Merge multiple SaveArgument JSON strings into one header string */
function mergeSaveArgs(...args) {
    const merged = {};
    for (const s of args) {
        if (!s)
            continue;
        try {
            Object.assign(merged, JSON.parse(s));
        }
        catch {
            // If any arg is malformed, ignore it (callers should validate upstream)
        }
    }
    return JSON.stringify(merged);
}
/** Heuristic: keys that generally require PATCH-style semantics (Xytech RC) */
const PATCH_REQUIRED_KEYS = new Set([
    'VoidWorkOrder',
    'UnVoidWorkOrder',
    'ActualizeSelected',
    'ActualizeAll',
    'Post',
    // 'LoadTemplate' and 'LoadServiceTemplate' may be PATCH in some installs; leave opt-in
]);
/** Decide content-type for this SaveArgument set */
function contentTypeForSaveArg(headerValue) {
    try {
        const obj = JSON.parse(headerValue);
        if (Object.keys(obj).some((k) => PATCH_REQUIRED_KEYS.has(k))) {
            return 'application/json-patch+json';
        }
    }
    catch {
        // Fallback to patch+json if unknown
        return 'application/json-patch+json';
    }
    return 'application/json';
}
/** Apply Accept/Content-Type + SaveArgument header to an existing headers object */
function applySaveArgumentHeaders(headers, saveArgHeaderValue, opts) {
    const h = headers;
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
function normalizeSaveArgumentUi(input) {
    if (!input || typeof input !== 'object')
        return { action: 'none' };
    const keys = Object.keys(input);
    if (keys.length === 1 && typeof input[keys[0]] === 'object') {
        const action = keys[0];
        const inner = input[action] || {};
        return {
            action,
            value: inner.value,
            updatePhase: inner.updatePhase,
            loadChildTemplates: inner.loadChildTemplates, // <- NEW
        };
    }
    const { action = 'none', value = '', updatePhase = true, loadChildTemplates = false } = input;
    return { action, value, updatePhase, loadChildTemplates };
}
/**
 * Resolve a raw UI parameter value into a final SaveArgument header string.
 * This centralizes all action → builder mappings so executors don't need switches.
 */
function resolveSaveArgumentHeader(input) {
    const { action, value, updatePhase, loadChildTemplates } = normalizeSaveArgumentUi(input);
    switch (action) {
        case 'loadTemplate': {
            if (!value)
                return undefined;
            return exports.sa.loadTemplate(String(value), { loadChildTemplates: !!loadChildTemplates });
        }
        case 'loadServiceTemplate': {
            if (!value)
                return undefined;
            return exports.sa.loadServiceTemplate(String(value));
        }
        case 'actualizeSelected': {
            if (!value)
                return undefined;
            const list = String(value)
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
            return exports.sa.actualizeSelected(list, updatePhase !== false);
        }
        case 'actualizeAll': {
            return exports.sa.actualizeAll(updatePhase !== false);
        }
        case 'post': {
            return exports.sa.postTcBatch();
        }
        case 'groupCode': {
            if (!value)
                return undefined;
            return exports.sa.groupCode(String(value));
        }
        case 'none':
        default:
            return undefined;
    }
}
/* -------------------- Convenience builders -------------------- */
/** Always include LoadChildTemplates (Y/N) when building the header */
exports.sa = {
    loadTemplate(templateNo, opts) {
        return saveArgToHeader({
            LoadTemplate: String(templateNo),
            LoadChildTemplates: opts?.loadChildTemplates ? 'Y' : 'N', // <- ALWAYS present
        });
    },
    loadServiceTemplate(templateNos) {
        const csv = Array.isArray(templateNos) ? templateNos.join(',') : String(templateNos);
        return saveArgToHeader({ LoadServiceTemplate: csv });
    },
    voidWorkOrder(woNoSeq) {
        return saveArgToHeader({ VoidWorkOrder: String(woNoSeq) });
    },
    unvoidWorkOrder(woNoSeq) {
        return saveArgToHeader({ UnVoidWorkOrder: String(woNoSeq) });
    },
    actualizeSelected(trxNos, updatePhase = true) {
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
    groupCode(groupCode) {
        return saveArgToHeader({ GroupCode: String(groupCode) });
    },
    combine(...args) {
        return mergeSaveArgs(...args);
    },
};
function coerceNumericString(val) {
    if (val === undefined || val === null)
        return undefined;
    const s = String(val).trim();
    if (!s)
        return undefined;
    return /^\d+$/.test(s) ? Number(s) : s;
}
function applySaveArgumentBodyEffects(resource, normalized, record) {
    const action = normalized?.action;
    if (resource === 'JmWorkOrder') {
        if (action === 'loadTemplate') {
            const coerced = coerceNumericString(normalized.value);
            if (coerced !== undefined)
                record.wo_template_no = coerced;
        }
    }
}

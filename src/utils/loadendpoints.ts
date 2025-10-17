import fs from 'fs';
import path from 'path';

export type Category = 'Root' | 'Record' | 'Sub List' | 'Sub Record';

export type XyEndpointEntry = {
    /** Top-level document, e.g., 'JmJob' */
    label: string;
    /** Actual route, e.g., '/JmJob/{keyName_jm_job}={keyValue_jm_job}/jm_episode' */
    value: string;
    /** HTTP methods exposed for this exact (or merged) route */
    methods: string[];
    /** Normalized signature for dedupe (placeholders collapsed) */
    signature?: string;
    /** Category: 'Root' | 'Record' | 'Sub List' | 'Sub Record' */
    category?: Category;
    /** Subresource name if present, e.g., 'jm_episode' */
    subresource?: string;
    /** Swagger summary (preferred human label) */
    summary?: string;
    /** Swagger tags for this path */
    tags?: string[];
    /** Extracted main key name for this path, e.g., 'job_no' */
    primaryKey?: string;
    methodSchemas?: {
        [method: string]: { req?: string[]; resp?: string[] };
    };
    methodSummaries?: { [method: string]: string | undefined };
};
// ---- add near other exports in loadEndpoints.ts ----
export function resolveWrapperKey(
  documentName: string,
  endpointPath: string,
  method: 'GET'|'POST'|'PATCH'|'DELETE'|'PUT'
): string | undefined {
  const dir = path.resolve(__dirname, '../../api-specs/AllSwaggerJson');
  if (!fs.existsSync(dir)) return undefined;

  const all = loadXytechEndpoints();
  const entry = all.find(e => e.value === endpointPath);
  const schemaCandidates =
    method === 'GET'
      ? (entry?.methodSchemas?.GET?.resp ?? entry?.methodSchemas?.GET?.req ?? [])
      : (entry?.methodSchemas?.[method]?.req ?? entry?.methodSchemas?.[method]?.resp ?? []);

  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));

  const tryFromSchema = (schemaName: string): string | undefined => {
    for (const f of files) {
      let data: any;
      try { data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch { continue; }
      const schema = findSchemaObject(data, schemaName);
      if (!schema) continue;

      // Typical Xytech pattern: properties.<schemaName>.items
      const props = schema.properties || {};
      if (props && typeof props === 'object') {
        if (schemaName in props) return schemaName;

        const keys = Object.keys(props);
        if (keys.length === 1) {
          const k = keys[0];
          const v = (props as any)[k];
          if (v && (v.type === 'array' || v.items || v.type === 'object')) return k;
        }
      }
    }
    return undefined;
  };

  for (const s of schemaCandidates) {
    const wrapper = tryFromSchema(s);
    if (wrapper) return wrapper;
  }
  return undefined;
}

// (ensure findSchemaObject and toSnakeCase helpers already exist in this file;
// if not, add a toSnakeCase helper identical to the one shown below)

// Simple caches
let _cacheAll: XyEndpointEntry[] | null = null;
let _cacheDocs: string[] | null = null;

function toDocumentName(route: string): string {
    const m = route.match(/^\/([^\/\{]+)/);
    return m ? m[1] : route.replace(/^\//, '');
}

// Collapse noisy placeholders to a stable signature
// Examples:
//   /JmJob/{keyName_jm_job}={keyValue_jm_job}      -> /JmJob/{key}={value}
//   /JmJob/{k}={v}/jm_episode/{k2}={v2}            -> /JmJob/{key}={value}/jm_episode/{key}={value}
function normalizeRouteSignature(route: string): string {
    let sig = route;
    sig = sig.replace(/\{[^}]+\}=\{[^}]+\}/g, '{key}={value}');
    sig = sig.replace(/\{[^}]+\}/g, '{key}');
    sig = sig.replace(/\/+/g, '/');
    return sig;
}

function categorize(signature: string): { category: Category; subresource?: string } {
    const parts = signature.split('/').filter(Boolean); // e.g., ["JmJob", "{key}={value}", "jm_episode", "{key}={value}"]
    if (parts.length === 1) return { category: 'Root' }; // /JmJob

    const hasRecord = /\{key\}=\{value\}/.test(signature);
    if (parts.length === 2 && hasRecord) return { category: 'Record' };

    if (hasRecord && parts.length >= 3) {
        const sub = parts[2];
        const rest = `/${parts.slice(3).join('/')}`;
        const isSubRecord = /\{key\}=\{value\}/.test(rest);
        return { category: isSubRecord ? 'Sub Record' : 'Sub List', subresource: sub };
    }

    return { category: 'Root' };
}

function extractPrimaryKeyFromParams(params?: any[]): string | undefined {
    if (!Array.isArray(params)) return undefined;
    // Example text: "The key name to identify the item. The main key for this path is - job_no. Other keys include - external_key."
    const re = /main key for this path is\s*-\s*([a-zA-Z0-9_]+)/i;
    for (const p of params) {
        const desc = typeof p?.description === 'string' ? p.description : undefined;
        if (!desc) continue;
        const m = desc.match(re);
        if (m?.[1]) return m[1];
    }
    return undefined;
}

function parseAllSwagger(): XyEndpointEntry[] {
    const dir = path.resolve(__dirname, '../../api-specs/AllSwaggerJson');
    if (!fs.existsSync(dir)) return [];

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
    const collected: (XyEndpointEntry & { _baseKey?: string })[] = [];

    for (const file of files) {
        const filePath = path.join(dir, file);
        let data: any;
        try {
            data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch {
            continue; // skip unreadable files
        }

        const paths = data.paths || {};
        for (const [route, ops] of Object.entries<any>(paths)) {
            const doc = toDocumentName(String(route));
            const rawSignature = normalizeRouteSignature(String(route));

            // baseKey: only strip a trailing record placeholder if it's at the END of the route
            //  - "/JmJob/{key}={value}"        -> "/JmJob"
            //  - "/JmJob"                      -> "/JmJob"
            //  - "/JmJob/{key}={value}/sub"   -> stays as-is (do NOT merge subs with root)
            const baseKey = rawSignature.replace(/\/\{key\}=\{value\}$/, '');

            const { category, subresource } = categorize(rawSignature);

            const methodsUpper: string[] = [];
            const summaries: string[] = [];
            const tagsSet = new Set<string>();
            let primaryKey: string | undefined;

            const methodSummaries: { [method: string]: string | undefined } = {}; // NEW
            // NEW: per-method schema refs
            const methodSchemas: XyEndpointEntry['methodSchemas'] = {};

            for (const [method, def] of Object.entries<any>(ops || {})) {
                const M = String(method).toUpperCase();
                methodsUpper.push(M);
                methodSummaries[M] = (typeof def?.summary === 'string' ? def.summary.trim() : undefined); // NEW
                if (typeof def?.summary === 'string' && def.summary.trim()) summaries.push(def.summary.trim());
                if (Array.isArray(def?.tags)) def.tags.forEach((t: string) => t && tagsSet.add(t));
                if (!primaryKey) {
                    const pk = extractPrimaryKeyFromParams(def?.parameters);
                    if (pk) primaryKey = pk;
                }

                const addRef = (arr: string[], ref?: string) => {
                    if (typeof ref === 'string') {
                        arr.push(ref.replace(/^#\/components\/schemas\//, ''));
                    }
                };

                // collect requestBody refs
                const reqRefs: string[] = [];
                const rb = def?.requestBody?.content;
                if (rb && typeof rb === 'object') {
                    for (const media of Object.values<any>(rb)) {
                        const sch = media?.schema;
                        addRef(reqRefs, sch?.$ref);
                        addRef(reqRefs, sch?.items?.$ref);
                    }
                }

                // collect response refs (prefer only 2xx success schemas, ignore generic Error)
                const respRefsSet = new Set<string>();
                const resps = def?.responses;
                if (resps && typeof resps === 'object') {
                    for (const [code, r] of Object.entries<any>(resps)) {
                        if (!/^2\d\d$/.test(String(code))) continue; // only 2xx
                        const content = r?.content;
                        if (!content || typeof content !== 'object') continue;
                        for (const media of Object.values<any>(content)) {
                            const sch = media?.schema;
                            const pushRef = (ref?: string) => {
                                if (typeof ref === 'string') {
                                    const name = ref.replace(/^#\/components\/schemas\//, '');
                                    if (!/^error$/i.test(name)) respRefsSet.add(name);
                                }
                            };
                            pushRef(sch?.$ref);
                            pushRef(sch?.items?.$ref);
                        }
                    }
                }

                const uniqReq = reqRefs.length ? Array.from(new Set(reqRefs)) : undefined;
                const uniqResp = respRefsSet.size ? Array.from(respRefsSet) : undefined;

                methodSchemas[M] = { req: uniqReq, resp: uniqResp };
            }

            // when pushing the entry:
            collected.push({
                label: doc,
                value: String(route),
                methods: Array.from(new Set(methodsUpper)).sort(),
                signature: rawSignature,
                category,
                subresource,
                summary: summaries[0],
                tags: Array.from(tagsSet),
                primaryKey,
                _baseKey: baseKey,
                methodSchemas, // 👈 NEW
                methodSummaries, // 👈 NEW
            });
        }
    }

    // Merge by (document, baseKey) so Root and Record variants collapse, but do NOT merge subresources
    const map = new Map<string, XyEndpointEntry & { _baseKey?: string }>();
    for (const e of collected) {
        const key = `${e.label}::${e._baseKey ?? e.signature}`;
        const existing = map.get(key);
        if (!existing) {
            map.set(key, { ...e });
        } else {
            // merge HTTP methods
            existing.methods = Array.from(new Set([...(existing.methods || []), ...(e.methods || [])])).sort();
            // keep a good summary if we don't have one yet
            if (!existing.summary && e.summary) existing.summary = e.summary;
            // union tags
            const tagMerged = new Set([...(existing.tags || []), ...(e.tags || [])]);
            existing.tags = Array.from(tagMerged);
            // prefer primaryKey if one side has it
            if (!existing.primaryKey && e.primaryKey) existing.primaryKey = e.primaryKey;
            // prefer the shorter/cleaner concrete route for display
            if ((e.value || '').length < (existing.value || '').length) existing.value = e.value;
            // merge per-method summaries (keep existing unless new provides one)
            if (e.methodSummaries) {
                existing.methodSummaries = existing.methodSummaries || {};
                for (const [m, s] of Object.entries(e.methodSummaries)) {
                    if (s && !existing.methodSummaries[m]) existing.methodSummaries[m] = s;
                }
            }
            // merge per-method request/response schema refs
            if (e.methodSchemas) {
                existing.methodSchemas = existing.methodSchemas || {};
                for (const [m, refs] of Object.entries(e.methodSchemas)) {
                    const prev = existing.methodSchemas[m] || {};
                    const mergedReq = Array.from(new Set([...(prev.req ?? []), ...(refs.req ?? [])]));
                    const mergedResp = Array.from(new Set([...(prev.resp ?? []), ...(refs.resp ?? [])]));
                    existing.methodSchemas[m] = {
                        req: mergedReq.length ? mergedReq : undefined,
                        resp: mergedResp.length ? mergedResp : undefined,
                    };
                }
            }
        }
    }

    const unique = Array.from(map.values()).map(({ _baseKey, ...rest }) => rest);

    // Sort by document, then by route for stability
    unique.sort((a, b) => {
        if (a.label !== b.label) return a.label.localeCompare(b.label);
        return a.value.localeCompare(b.value);
    });

    return unique;
}

/** All endpoints (deduped, categorized, with summary/tags/primaryKey) */
export function loadXytechEndpoints(): XyEndpointEntry[] {
    if (_cacheAll) return _cacheAll;
    _cacheAll = parseAllSwagger();
    return _cacheAll;
}

/** Unique document names. */
export function loadXytechDocuments(): string[] {
    if (_cacheDocs) return _cacheDocs;
    const all = loadXytechEndpoints();
    _cacheDocs = Array.from(new Set(all.map((e) => e.label))).sort((a, b) => a.localeCompare(b));
    return _cacheDocs;
}

/** Endpoints for a specific document */
export function loadEndpointsForDocument(documentName: string): XyEndpointEntry[] {
    const all = loadXytechEndpoints();
    return all.filter((e) => e.label === documentName);
}

/** Optional: pretty helper retained for compatibility */
export function prettyEndpointName(entry: XyEndpointEntry): string {
    const cat = entry.category || 'Root';
    if (cat === 'Root') return `${entry.label} — ${entry.summary ?? entry.value}`;
    if (cat === 'Record') return `${entry.label} — [Record]`;
    if (entry.subresource) return `${entry.label} — ${entry.subresource} [${cat}]`;
    return `${entry.label} — [${cat}]`;
}
// --- Dynamic field extraction (from components.schemas) ----------------------

/** Cache of document -> field names */
const _fieldsCache: Record<string, string[] | undefined> = {};

function toSnakeCase(name: string): string {
    return name
        .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
        .replace(/\s+/g, '_')
        .toLowerCase();
}

function findSchemaObject(data: any, schemaName: string): any | undefined {
    // OpenAPI 3
    const oas3 = data?.components?.schemas?.[schemaName];
    if (oas3) return oas3;
    // Swagger 2
    const oas2 = data?.definitions?.[schemaName];
    if (oas2) return oas2;
    return undefined;
}

/**
 * Extract direct child property keys for the selected document/endpoint/method.
 * Primary path (when available via method schema refs):
 *   components.schemas.<schemaName>.properties.<schemaName>.items.properties
 * Fallback path (by document snake name):
 *   components.schemas.<doc_snake>.properties.<doc_snake>.items.properties
 *
 * By default preserves schema order (first-seen wins across files). Set options.sort='alpha' for alphabetical.
 */
export function loadFieldNamesForDocument(
    documentName: string,
    options?: { sort?: 'schema' | 'alpha'; endpoint?: string; method?: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' }
): string[] {
    if (!documentName) return [];

    const sortMode = options?.sort ?? 'schema';
    const cacheKey = `${documentName}::${options?.endpoint ?? ''}::${(options?.method ?? '').toUpperCase()}::${sortMode}`;
    if (_fieldsCache[cacheKey]) return _fieldsCache[cacheKey]!;

    const dir = path.resolve(__dirname, '../../api-specs/AllSwaggerJson');
    if (!fs.existsSync(dir)) return [];

    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
    const docSnake = toSnakeCase(documentName);

    // Derive candidate schema names from the selected endpoint+method (request schema preferred, then response)
    let schemaCandidatesFromMethod: string[] = [];
    const allEndpoints = loadXytechEndpoints();
    const chosen = options?.endpoint ? allEndpoints.find(e => e.label === documentName && e.value === options.endpoint) : undefined;
    const httpMethod = (options?.method ?? '').toUpperCase();
    if (chosen && httpMethod) {
        // For GET, prefer response schemas; for others, prefer request schemas
        const byRespFirst = httpMethod === 'GET'
            ? [...(chosen.methodSchemas?.[httpMethod]?.resp ?? []), ...(chosen.methodSchemas?.[httpMethod]?.req ?? [])]
            : [...(chosen.methodSchemas?.[httpMethod]?.req ?? []), ...(chosen.methodSchemas?.[httpMethod]?.resp ?? [])];
        schemaCandidatesFromMethod = byRespFirst.filter(n => !/^error$/i.test(n));
    }

    const ordered: string[] = [];
    const seen = new Set<string>();
    let anyFound = false;

    const pushKey = (k: string) => {
        if (!seen.has(k)) {
            seen.add(k);
            ordered.push(k);
        }
    };

    for (const file of files) {
        let data: any;
        try {
            data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
        } catch {
            continue;
        }

        // 1) Try method-based schema refs first (e.g., jm_work_order for MoMediaOrder POST)
        if (schemaCandidatesFromMethod.length) {
            for (const schemaName of schemaCandidatesFromMethod) {
                const schema = findSchemaObject(data, schemaName);
                const propsAtPath =
                    schema?.properties?.[schemaName]?.items?.properties
                    ?? schema?.items?.properties
                    ?? schema?.properties;

                if (propsAtPath && typeof propsAtPath === 'object') {
                    const keys = Object.keys(propsAtPath);
                    if (!keys.length) {
                        // skip empty properties objects
                    } else {
                        anyFound = true;
                        for (const key of keys) pushKey(key);
                    }
                }
            }
        }

        // 2) Fallback to document snake name
        if (!anyFound) {
            const schema = findSchemaObject(data, docSnake);
            const propsAtPath =
                schema?.properties?.[docSnake]?.items?.properties
                ?? schema?.items?.properties
                ?? schema?.properties;

            if (propsAtPath && typeof propsAtPath === 'object') {
                const keys = Object.keys(propsAtPath);
                if (!keys.length) {
                    // skip empty properties objects
                } else {
                    anyFound = true;
                    for (const key of keys) pushKey(key);
                }
            }
        }
    }

    const result = sortMode === 'alpha' ? [...ordered].sort((a, b) => a.localeCompare(b)) : ordered;
    _fieldsCache[cacheKey] = result;
    return result;
}

/**
 * Infer field types for the selected document/endpoint/method.
 * Returns a map of fieldName -> 'string' | 'number' | 'dateTime' | 'boolean'
 */
export function loadFieldTypesForDocument(
  documentName: string,
  options?: { endpoint?: string; method?: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' }
): Record<string, 'string' | 'number' | 'dateTime' | 'boolean'> {
  if (!documentName) return {};

  const dir = path.resolve(__dirname, '../../api-specs/AllSwaggerJson');
  if (!fs.existsSync(dir)) return {};

  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  const docSnake = toSnakeCase(documentName);

  // Derive candidate schema names from the selected endpoint+method (request schema preferred, then response)
  let schemaCandidatesFromMethod: string[] = [];
  const allEndpoints = loadXytechEndpoints();
  const chosen = options?.endpoint ? allEndpoints.find(e => e.label === documentName && e.value === options.endpoint) : undefined;
  const httpMethod = (options?.method ?? '').toUpperCase();
  if (chosen && httpMethod) {
    const byRespFirst = httpMethod === 'GET'
      ? [...(chosen.methodSchemas?.[httpMethod]?.resp ?? []), ...(chosen.methodSchemas?.[httpMethod]?.req ?? [])]
      : [...(chosen.methodSchemas?.[httpMethod]?.req ?? []), ...(chosen.methodSchemas?.[httpMethod]?.resp ?? [])];
    schemaCandidatesFromMethod = byRespFirst.filter(n => !/^error$/i.test(n));
  }

  const out: Record<string, 'string' | 'number' | 'dateTime' | 'boolean'> = {};

  const coerceByDataType = (dt?: string): 'string' | 'number' | 'dateTime' | 'boolean' => {
    const t = (dt || '').trim();
    if (/^date\s*time/i.test(t) || /^datetime/i.test(t)) return 'dateTime';
    if (/^bool/i.test(t)) return 'boolean';
    if (/^int/i.test(t) || /^decimal/i.test(t) || /^double/i.test(t) || /^number/i.test(t)) return 'number';
    if (/^string/i.test(t)) return 'string';
    return 'string';
  };

  const coerceByJsonType = (schema: any): 'string' | 'number' | 'dateTime' | 'boolean' => {
    const t = schema?.type;
    if (t === 'boolean') return 'boolean';
    if (t === 'integer' || t === 'number') return 'number';
    if (t === 'string') {
      if (schema?.format && /date|time/i.test(schema.format)) return 'dateTime';
      return 'string';
    }
    const props = schema?.properties;
    if (props && typeof props === 'object') {
      for (const v of Object.values<any>(props)) {
        if (v?.type === 'integer' || v?.type === 'number') return 'number';
        if (v?.type === 'boolean') return 'boolean';
        if (v?.type === 'string') {
          if (v?.format && /date|time/i.test(v.format)) return 'dateTime';
          return 'string';
        }
      }
    }
    return 'string';
  };

  const considerSchema = (schemaName: string, data: any) => {
    const schema = findSchemaObject(data, schemaName);
    if (!schema) return;
    const propsAtPath =
      schema?.properties?.[schemaName]?.items?.properties
      ?? schema?.items?.properties
      ?? schema?.properties;
    if (!propsAtPath || typeof propsAtPath !== 'object') return;

    for (const [fieldName, fieldSchema] of Object.entries<any>(propsAtPath)) {
      const desc: string = fieldSchema?.description || '';
      const m = desc.match(/data_type:\s*([^<]+)/i);
      const dataType = m ? m[1].trim() : undefined;
      const inferred = dataType ? coerceByDataType(dataType) : coerceByJsonType(fieldSchema);
      if (!(fieldName in out)) out[fieldName] = inferred;
    }
  };

  for (const file of files) {
    let data: any;
    try { data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')); } catch { continue; }

    if (schemaCandidatesFromMethod.length) {
      for (const schemaName of schemaCandidatesFromMethod) considerSchema(schemaName, data);
    }

    if (Object.keys(out).length === 0) {
      considerSchema(docSnake, data);
    }
  }

  return out;
}
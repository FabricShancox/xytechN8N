"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createResourceSchemaUtils = createResourceSchemaUtils;
/**
 * Creates schema utility functions for a given resource based on its OpenAPI spec.
 * * @param spec The full OpenAPI specification object.
 * @param resourceKey The primary resource key (e.g., 'jm_job', 'jm_work_order').
 * @param fallbackFields A list of unique field names to use for heuristic search (e.g., ['wo_no_seq', 'wo_desc']).
 * @param postPath The relative path for the POST operation (e.g., '/JmWorkOrder').
 */
function createResourceSchemaUtils(spec, resourceKey, fallbackFields, postPath) {
    const components = (spec.components ?? {});
    const schemas = (components.schemas ?? {});
    const paths = (spec.paths ?? {});
    function getByRef(ref) {
        if (!ref || typeof ref !== 'string')
            return;
        const parts = ref.split('/').filter(Boolean);
        if (parts.length < 3)
            return;
        const [, compKey, schemaKey] = parts.slice(-3);
        if (compKey !== 'schemas')
            return;
        const candidate = (components.schemas ?? {})[schemaKey];
        return candidate;
    }
    function hasProps(obj) {
        return !!obj && !!obj.properties && typeof obj.properties === 'object';
    }
    /**
     * Given a candidate schema node, extract the *actual* field properties.
     * Handles the single-property array wrapper common in Xytech specs.
     */
    function extractFieldProperties(node) {
        if (!hasProps(node))
            return {};
        const props = node.properties;
        // Check for array wrapper matching resourceKey
        const wrapper = props[resourceKey];
        if (wrapper &&
            typeof wrapper === 'object' &&
            wrapper.type === 'array' &&
            wrapper.items &&
            typeof wrapper.items === 'object' &&
            hasProps(wrapper.items)) {
            return (wrapper.items.properties ?? {});
        }
        // Generic: if there is *one* top-level property and it is an array-of-objects, also unwrap
        const keys = Object.keys(props);
        if (keys.length === 1) {
            const only = props[keys[0]];
            if (only &&
                typeof only === 'object' &&
                only.type === 'array' &&
                only.items &&
                typeof only.items === 'object' &&
                hasProps(only.items)) {
                return (only.items.properties ?? {});
            }
        }
        // Otherwise, assume the props themselves are the fields
        return props;
    }
    // --- Schema Discovery Logic ---
    let resourceSchema = schemas[resourceKey] ||
        schemas[resourceKey.toUpperCase()];
    // 2) Try name/title heuristics
    if (!hasProps(resourceSchema)) {
        for (const [, sch] of Object.entries(schemas)) {
            const s = sch;
            const title = String(s.title ?? '').toLowerCase();
            // Use case-insensitive resourceKey matching
            if (title.includes(resourceKey.replace(/_/g, ' '))) {
                if (hasProps(s)) {
                    resourceSchema = s;
                    break;
                }
            }
        }
    }
    // 3) Try resolving POST requestBody $ref
    if (!hasProps(resourceSchema) && postPath) {
        const postEntry = Object.entries(paths).find(([p, v]) => {
            return p.toLowerCase().replace(/\/+/g, '/') === postPath.toLowerCase() && v && typeof v === 'object' && v.post;
        });
        if (postEntry) {
            const [, postObj] = postEntry;
            const rb = (postObj.post?.requestBody ?? {});
            const content = (rb.content ?? {});
            const appJson = (content['application/json'] ?? {});
            const schemaRef = appJson.schema?.$ref;
            const resolved = getByRef(schemaRef);
            if (hasProps(resolved))
                resourceSchema = resolved;
        }
    }
    // 4) Fallback: first schema that looks like the resource with known fields nested inside
    if (!hasProps(resourceSchema)) {
        for (const sch of Object.values(schemas)) {
            const s = sch;
            if (!hasProps(s))
                continue;
            const inner = extractFieldProperties(s);
            if (fallbackFields.some(f => inner[f])) {
                resourceSchema = s;
                break;
            }
        }
    }
    // 🔍 Final properties (drill into wrapper if present)
    const resourceProperties = extractFieldProperties(resourceSchema);
    // --- Export Utilities ---
    const resourceFields = Object.keys(resourceProperties).sort();
    const resourceFieldSet = new Set(resourceFields);
    const fieldsCsv = (subset) => {
        if (!subset)
            return resourceFields.join(',');
        const list = Array.isArray(subset)
            ? subset
            : String(subset)
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
        const filtered = list.filter((f) => resourceFieldSet.has(f));
        return filtered.join(',');
    };
    const fieldOptions = () => {
        if (!resourceFields.length) {
            return [{ name: `— No fields found in ${resourceKey} schema —`, value: '' }];
        }
        return resourceFields.map((key) => ({ name: key, value: key }));
    };
    return {
        resourceFields,
        fieldsCsv,
        fieldOptions,
        schemaObject: resourceSchema ?? {},
        schemaProperties: resourceProperties,
    };
}

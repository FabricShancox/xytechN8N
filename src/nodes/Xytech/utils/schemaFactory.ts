import type { INodeProperties } from 'n8n-workflow';

type AnyObject = Record<string, any>;
type FieldOptionsFn = () => Array<{ name: string; value: string }>;

interface SchemaUtils {
  resourceFields: string[];
  fieldsCsv: (subset?: string[] | string) => string;
  fieldOptions: FieldOptionsFn;
  schemaObject: AnyObject;
  schemaProperties: AnyObject;
}

/**
 * Creates schema utility functions for a given resource based on its OpenAPI spec.
 * * @param spec The full OpenAPI specification object.
 * @param resourceKey The primary resource key (e.g., 'jm_job', 'jm_work_order').
 * @param fallbackFields A list of unique field names to use for heuristic search (e.g., ['wo_no_seq', 'wo_desc']).
 * @param postPath The relative path for the POST operation (e.g., '/JmWorkOrder').
 */
export function createResourceSchemaUtils(
  spec: AnyObject,
  resourceKey: string,
  fallbackFields: string[],
  postPath: string,
): SchemaUtils {
  const components = (spec.components ?? {}) as AnyObject;
  const schemas = (components.schemas ?? {}) as AnyObject;
  const paths = (spec.paths ?? {}) as AnyObject;

  function getByRef(ref?: string): AnyObject | undefined {
    if (!ref || typeof ref !== 'string') return;
    const parts = ref.split('/').filter(Boolean);
    if (parts.length < 3) return;
    const [, compKey, schemaKey] = parts.slice(-3);
    if (compKey !== 'schemas') return;
    const candidate = (components.schemas ?? {})[schemaKey];
    return candidate as AnyObject | undefined;
  }

  function hasProps(obj: AnyObject | undefined): obj is AnyObject {
    return !!obj && !!obj.properties && typeof obj.properties === 'object';
  }

  /**
   * Given a candidate schema node, extract the *actual* field properties.
   * Handles the single-property array wrapper common in Xytech specs.
   */
  function extractFieldProperties(node?: AnyObject): AnyObject {
    if (!hasProps(node)) return {};
    const props = node.properties as AnyObject;

    // Check for array wrapper matching resourceKey
    const wrapper = props[resourceKey];
    if (
      wrapper &&
      typeof wrapper === 'object' &&
      wrapper.type === 'array' &&
      wrapper.items &&
      typeof wrapper.items === 'object' &&
      hasProps(wrapper.items)
    ) {
      return (wrapper.items.properties ?? {}) as AnyObject;
    }

    // Generic: if there is *one* top-level property and it is an array-of-objects, also unwrap
    const keys = Object.keys(props);
    if (keys.length === 1) {
      const only = props[keys[0]];
      if (
        only &&
        typeof only === 'object' &&
        only.type === 'array' &&
        only.items &&
        typeof only.items === 'object' &&
        hasProps(only.items)
      ) {
        return (only.items.properties ?? {}) as AnyObject;
      }
    }

    // Otherwise, assume the props themselves are the fields
    return props;
  }

  // --- Schema Discovery Logic ---
  let resourceSchema: AnyObject | undefined =
    (schemas[resourceKey] as AnyObject) ||
    (schemas[resourceKey.toUpperCase()] as AnyObject);

  // 2) Try name/title heuristics
  if (!hasProps(resourceSchema)) {
    for (const [, sch] of Object.entries(schemas)) {
      const s = sch as AnyObject;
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
      const rb = (postObj.post?.requestBody ?? {}) as AnyObject;
      const content = (rb.content ?? {}) as AnyObject;
      const appJson = (content['application/json'] ?? {}) as AnyObject;
      const schemaRef = appJson.schema?.$ref as string | undefined;
      const resolved = getByRef(schemaRef);
      if (hasProps(resolved)) resourceSchema = resolved;
    }
  }

  // 4) Fallback: first schema that looks like the resource with known fields nested inside
  if (!hasProps(resourceSchema)) {
    for (const sch of Object.values(schemas)) {
      const s = sch as AnyObject;
      if (!hasProps(s)) continue;
      const inner = extractFieldProperties(s);
      if (fallbackFields.some(f => inner[f])) {
        resourceSchema = s;
        break;
      }
    }
  }

  // 🔍 Final properties (drill into wrapper if present)
  const resourceProperties: AnyObject = extractFieldProperties(resourceSchema);

  // --- Export Utilities ---
  const resourceFields: string[] = Object.keys(resourceProperties).sort();
  const resourceFieldSet = new Set(resourceFields);

  const fieldsCsv = (subset?: string[] | string): string => {
    if (!subset) return resourceFields.join(',');
    const list = Array.isArray(subset)
      ? subset
      : String(subset)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
    const filtered = list.filter((f) => resourceFieldSet.has(f));
    return filtered.join(',');
  };

  const fieldOptions: FieldOptionsFn = () => {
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
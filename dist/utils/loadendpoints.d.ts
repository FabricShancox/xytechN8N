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
        [method: string]: {
            req?: string[];
            resp?: string[];
        };
    };
    methodSummaries?: {
        [method: string]: string | undefined;
    };
};
export declare function resolveWrapperKey(documentName: string, endpointPath: string, method: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT'): string | undefined;
/** All endpoints (deduped, categorized, with summary/tags/primaryKey) */
export declare function loadXytechEndpoints(): XyEndpointEntry[];
/** Unique document names. */
export declare function loadXytechDocuments(): string[];
/** Endpoints for a specific document */
export declare function loadEndpointsForDocument(documentName: string): XyEndpointEntry[];
/** Optional: pretty helper retained for compatibility */
export declare function prettyEndpointName(entry: XyEndpointEntry): string;
/**
 * Extract direct child property keys for the selected document/endpoint/method.
 * Primary path (when available via method schema refs):
 *   components.schemas.<schemaName>.properties.<schemaName>.items.properties
 * Fallback path (by document snake name):
 *   components.schemas.<doc_snake>.properties.<doc_snake>.items.properties
 *
 * By default preserves schema order (first-seen wins across files). Set options.sort='alpha' for alphabetical.
 */
export declare function loadFieldNamesForDocument(documentName: string, options?: {
    sort?: 'schema' | 'alpha';
    endpoint?: string;
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
}): string[];
/**
 * Infer field types for the selected document/endpoint/method.
 * Returns a map of fieldName -> 'string' | 'number' | 'dateTime' | 'boolean'
 */
export declare function loadFieldTypesForDocument(documentName: string, options?: {
    endpoint?: string;
    method?: 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
}): Record<string, 'string' | 'number' | 'dateTime' | 'boolean'>;

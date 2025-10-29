type AnyObject = Record<string, any>;
type FieldOptionsFn = () => Array<{
    name: string;
    value: string;
}>;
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
export declare function createResourceSchemaUtils(spec: AnyObject, resourceKey: string, fallbackFields: string[], postPath: string): SchemaUtils;
export {};

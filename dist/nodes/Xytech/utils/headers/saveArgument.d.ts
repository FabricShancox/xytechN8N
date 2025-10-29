import type { IDataObject } from 'n8n-workflow';
/** String-literal keys we support in SaveArgument */
export type SaveArgKey = 'LoadTemplate' | 'LoadChildTemplates' | 'LoadServiceTemplate' | 'VoidWorkOrder' | 'UnVoidWorkOrder' | 'ActualizeSelected' | 'ActualizeUpdatePhase' | 'ActualizeAll' | 'Post' | 'GroupCode';
/** A SaveArgument payload (object keyed by SaveArgKey) */
export type SaveArgObject = Partial<Record<SaveArgKey, string>>;
/** Build a JSON string for the SaveArgument header from an object */
export declare function saveArgToHeader(obj: SaveArgObject): string;
/** Merge multiple SaveArgument JSON strings into one header string */
export declare function mergeSaveArgs(...args: string[]): string;
/** Decide content-type for this SaveArgument set */
export declare function contentTypeForSaveArg(headerValue: string): 'application/json' | 'application/json-patch+json';
/** Apply Accept/Content-Type + SaveArgument header to an existing headers object */
export declare function applySaveArgumentHeaders(headers: IDataObject, saveArgHeaderValue: string, opts?: {
    forcePatchContentType?: boolean;
    accept?: string;
}): void;
/**
 * Normalizes both the old collection shape and the new fixedCollection shape
 * emitted by the UI into a common structure.
 *
 * Old shape: { action: "loadTemplate", value: "1234", updatePhase: true }
 * New shape: { loadTemplate: { value: "1234" } }
 */
/** UI normalization: include loadChildTemplates for loadTemplate */
export declare function normalizeSaveArgumentUi(input: any): {
    action: string;
    value?: string;
    updatePhase?: boolean;
    loadChildTemplates?: boolean;
};
/**
 * Resolve a raw UI parameter value into a final SaveArgument header string.
 * This centralizes all action → builder mappings so executors don't need switches.
 */
export declare function resolveSaveArgumentHeader(input: any): string | undefined;
/** Always include LoadChildTemplates (Y/N) when building the header */
export declare const sa: {
    loadTemplate(templateNo: string, opts?: {
        loadChildTemplates?: boolean;
    }): string;
    loadServiceTemplate(templateNos: string | number | Array<string | number>): string;
    voidWorkOrder(woNoSeq: string): string;
    unvoidWorkOrder(woNoSeq: string): string;
    actualizeSelected(trxNos: Array<string | number>, updatePhase?: boolean): string;
    actualizeAll(updatePhase?: boolean): string;
    postTcBatch(): string;
    groupCode(groupCode: string): string;
    combine(...args: string[]): string;
};
/** Body effects remain: loadTemplate adds `wo_template_no` */
export type NormalizedSaveArg = {
    action: string;
    value?: string;
    updatePhase?: boolean;
    loadChildTemplates?: boolean;
};
export declare function applySaveArgumentBodyEffects(resource: string, normalized: NormalizedSaveArg, record: Record<string, unknown>): void;

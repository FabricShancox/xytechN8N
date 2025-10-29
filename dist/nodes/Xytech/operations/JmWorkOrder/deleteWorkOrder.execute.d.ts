import type { IDataObject } from 'n8n-workflow';
/**
 * Void (soft-delete) a Work Order using SaveArgument: {"VoidWorkOrder":"<wo_no_seq>"}.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Sends a minimal body including wo_no_seq.
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
export declare function execDeleteWorkOrder(this: any, i: number, returnItems: Array<{
    json: IDataObject;
}>): Promise<void>;

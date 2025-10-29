import type { IDataObject } from 'n8n-workflow';
/**
 * Restore a Work Order by PATCHing just a saveArgument Header.
 * Uses record endpoint: /JmWorkOrder/wo_no_seq={id}
 * Pushes into returnItems (adapter-friendly) and returns void.
 */
export declare function execRestoreWorkOrder(this: any, i: number, returnItems: Array<{
    json: IDataObject;
}>): Promise<void>;

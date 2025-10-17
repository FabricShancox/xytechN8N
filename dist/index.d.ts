import type { INodeType } from 'n8n-workflow';
import { XytechApi } from './credentials/XytechApi.credentials';
export * from './nodes/XytechGeneric/XytechGeneric.node';
export declare const nodes: INodeType[];
export declare const credentials: (typeof XytechApi)[];

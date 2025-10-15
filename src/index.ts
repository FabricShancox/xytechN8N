import type { INodeType } from 'n8n-workflow';
import { Xytech } from './nodes/Xytech/Xytech.node';
import { XytechApi } from './credentials/XytechApi.credentials';

export const nodes: INodeType[] = [new Xytech()];
export const credentials = [XytechApi];

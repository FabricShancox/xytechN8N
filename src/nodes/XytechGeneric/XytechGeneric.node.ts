import type {
    INodeType,
    INodeTypeDescription,
    INodeExecutionData,
    INodePropertyOptions,
    ILoadOptionsFunctions,
} from 'n8n-workflow';

import { properties } from './descriptions';
import { execHttpOperation } from './execHttp';
import {
    loadXytechDocuments,
    loadEndpointsForDocument,
    loadFieldNamesForDocument,
    loadFieldTypesForDocument,
} from '../../utils/loadendpoints'; // ← fix casing

export class XytechGeneric implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Xytech (Generic)',
        name: 'xytechGeneric',
        group: ['input'],
        version: 1,
        description: 'Generic Xytech HTTP-style operations over documents',
        defaults: { name: 'Xytech (Generic)' },
        inputs: ['main'],
        outputs: ['main'],
        credentials: [{ name: 'xytechApi', required: true }],
        properties,
    };

    methods = {
        loadOptions: {
            async getDocumentOptions(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
                return loadXytechDocuments().map((d) => ({ name: d, value: d }));
            },

            async getEndpointOptionsForDoc(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
                const doc = (this.getCurrentNodeParameter('document') as string) || '';
                if (!doc) return [];

                const entries = loadEndpointsForDocument(doc);
                const opts: INodePropertyOptions[] = [];

                for (const e of entries) {
                    const methods = (e.methods || []).map((m) => m.toUpperCase());
                    for (const m of methods) {
                        const raw = e.methodSummaries?.[m] ?? e.summary ?? e.tags?.[0] ?? `${e.value} [${m}]`;
                        const name = String(raw).trim().replace(/\.$/, '');
                        opts.push({
                            name,
                            value: `${e.value}::${m}`, // encode method with endpoint
                            description: `Method: ${m}`,
                        });
                    }
                }
                return opts;
            },
            async getFieldNamesForDoc(this: ILoadOptionsFunctions) {
                try {
                    const doc = (this.getCurrentNodeParameter('document') as string) || '';
                    if (!doc) return [];
                    const endpointVal = (this.getCurrentNodeParameter('endpoint') as string) || '';
                    if (!endpointVal) return [];
                    const [route, methodRaw] = endpointVal.split('::');
                    const method = (methodRaw || '').toUpperCase() as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' | '';

                    const names = loadFieldNamesForDocument(doc, { endpoint: route || '', method: method as any, sort: 'schema' });
                    return names.map(n => ({ name: n, value: n }));
                } catch {
                    return [];
                }
            },

            async getNonDateFieldNamesForDoc(this: ILoadOptionsFunctions) {
                try {
                    const doc = (this.getCurrentNodeParameter('document') as string) || '';
                    if (!doc) return [];
                    const endpointVal = (this.getCurrentNodeParameter('endpoint') as string) || '';
                    if (!endpointVal) return [];
                    const [route, methodRaw] = endpointVal.split('::');
                    const method = (methodRaw || '').toUpperCase() as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' | '';

                    const typeMap = loadFieldTypesForDocument(doc, { endpoint: route || '', method: method as any });
                    const names = Object.keys(typeMap).filter(k => typeMap[k] !== 'dateTime');
                    // fallback if type map is empty
                    if (!names.length) {
                        const all = loadFieldNamesForDocument(doc, { endpoint: route || '', method: method as any, sort: 'schema' });
                        return all.map(n => ({ name: n, value: n }));
                    }
                    return names.map(n => ({ name: n, value: n }));
                } catch {
                    return [];  
                }
            },

            async getDateFieldNamesForDoc(this: ILoadOptionsFunctions) {
                try {
                    const doc = (this.getCurrentNodeParameter('document') as string) || '';
                    if (!doc) return [];
                    const endpointVal = (this.getCurrentNodeParameter('endpoint') as string) || '';
                    if (!endpointVal) return [];
                    const [route, methodRaw] = endpointVal.split('::');
                    const method = (methodRaw || '').toUpperCase() as 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT' | '';

                    // primary: use schema-derived type map
                    const typeMap = loadFieldTypesForDocument(doc, { endpoint: route || '', method: method as any });
                    const dateNames = Object.keys(typeMap).filter(k => typeMap[k] === 'dateTime');
                    return dateNames.map(n => ({ name: n, value: n }));
                } catch {
                    return [];
                }
            },
        },
    };

    async execute(this: any): Promise<INodeExecutionData[][]> {
        const items = this.getInputData();
        const out: INodeExecutionData[] = [];
        for (let i = 0; i < items.length; i++) {
            await execHttpOperation.call(this, i, out);
        }
        return [out];
    }
}
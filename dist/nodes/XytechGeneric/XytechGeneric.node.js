"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.XytechGeneric = void 0;
const descriptions_1 = require("./descriptions");
const execHttp_1 = require("./execHttp");
const loadendpoints_1 = require("../../utils/loadendpoints"); // ← fix casing
class XytechGeneric {
    constructor() {
        this.description = {
            displayName: 'Xytech (Generic)',
            name: 'xytechGeneric',
            group: ['input'],
            version: 1,
            description: 'Generic Xytech HTTP-style operations over documents',
            defaults: { name: 'Xytech (Generic)' },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'xytechApi', required: true }],
            properties: descriptions_1.properties,
        };
        this.methods = {
            loadOptions: {
                async getDocumentOptions() {
                    return (0, loadendpoints_1.loadXytechDocuments)().map((d) => ({ name: d, value: d }));
                },
                async getEndpointOptionsForDoc() {
                    const doc = this.getCurrentNodeParameter('document') || '';
                    if (!doc)
                        return [];
                    const entries = (0, loadendpoints_1.loadEndpointsForDocument)(doc);
                    const opts = [];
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
                async getFieldNamesForDoc() {
                    try {
                        const doc = this.getCurrentNodeParameter('document') || '';
                        if (!doc)
                            return [];
                        const endpointVal = this.getCurrentNodeParameter('endpoint') || '';
                        if (!endpointVal)
                            return [];
                        const [route, methodRaw] = endpointVal.split('::');
                        const method = (methodRaw || '').toUpperCase();
                        const names = (0, loadendpoints_1.loadFieldNamesForDocument)(doc, { endpoint: route || '', method: method, sort: 'schema' });
                        return names.map(n => ({ name: n, value: n }));
                    }
                    catch {
                        return [];
                    }
                },
                async getNonDateFieldNamesForDoc() {
                    try {
                        const doc = this.getCurrentNodeParameter('document') || '';
                        if (!doc)
                            return [];
                        const endpointVal = this.getCurrentNodeParameter('endpoint') || '';
                        if (!endpointVal)
                            return [];
                        const [route, methodRaw] = endpointVal.split('::');
                        const method = (methodRaw || '').toUpperCase();
                        const typeMap = (0, loadendpoints_1.loadFieldTypesForDocument)(doc, { endpoint: route || '', method: method });
                        const names = Object.keys(typeMap).filter(k => typeMap[k] !== 'dateTime');
                        // fallback if type map is empty
                        if (!names.length) {
                            const all = (0, loadendpoints_1.loadFieldNamesForDocument)(doc, { endpoint: route || '', method: method, sort: 'schema' });
                            return all.map(n => ({ name: n, value: n }));
                        }
                        return names.map(n => ({ name: n, value: n }));
                    }
                    catch {
                        return [];
                    }
                },
                async getDateFieldNamesForDoc() {
                    try {
                        const doc = this.getCurrentNodeParameter('document') || '';
                        if (!doc)
                            return [];
                        const endpointVal = this.getCurrentNodeParameter('endpoint') || '';
                        if (!endpointVal)
                            return [];
                        const [route, methodRaw] = endpointVal.split('::');
                        const method = (methodRaw || '').toUpperCase();
                        // primary: use schema-derived type map
                        const typeMap = (0, loadendpoints_1.loadFieldTypesForDocument)(doc, { endpoint: route || '', method: method });
                        const dateNames = Object.keys(typeMap).filter(k => typeMap[k] === 'dateTime');
                        return dateNames.map(n => ({ name: n, value: n }));
                    }
                    catch {
                        return [];
                    }
                },
            },
        };
    }
    async execute() {
        const items = this.getInputData();
        const out = [];
        for (let i = 0; i < items.length; i++) {
            await execHttp_1.execHttpOperation.call(this, i, out);
        }
        return [out];
    }
}
exports.XytechGeneric = XytechGeneric;

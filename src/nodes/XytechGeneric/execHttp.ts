import type { IDataObject } from 'n8n-workflow';
import { xytechRequest, buildHeaders } from '../Xytech/transport';
// Use the correctly-cased utils path and include all helpers
import { loadXytechEndpoints, resolveWrapperKey, loadFieldTypesForDocument } from '../../utils/loadendpoints';

function isRecordPath(p: string): boolean {
	return /\{[^}]+\}/.test(p) || /=\{[^}]+\}/.test(p) || /=/.test(p);
}

// Map document names to Xytech body wrapper keys
const wrapperMap: Record<string, string> = {
	JmJob: 'jm_job',
	// Add more: JmJobDetail: 'jm_job_detail', ...
};

// Optional: date normalization per document
const dateFieldsByDoc: Record<string, string[]> = {
	JmJob: ['date_started'],
	// Add more per doc if needed
};

type Operation = 'GET_RECORD' | 'GET_LIST' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';
type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE' | 'PUT';

function toSnakeCase(name: string): string {
	return name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/\s+/g, '_').toLowerCase();
}

function normalizeDateMidnight(value: string) {
	const d = new Date(value);
	const yyyy = d.getUTCFullYear();
	const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
	const dd = String(d.getUTCDate()).padStart(2, '0');
	return `${yyyy}-${mm}-${dd}T00:00:00`;
}

function buildEndpoint(document: string, fields: Array<{ name: string; value: string }>): string {
	const segs = [document];
	for (const kv of fields || []) {
		const k = (kv.name || '').trim();
		const v = (kv.value || '').trim();
		if (k && v) segs.push(`${k}=${encodeURIComponent(v)}`);
	}
	return `/${segs.join('/')}`;
}

function buildBodyFromCore(
	document: string,
	coreItems: Array<{ fieldId: string; value: any }>,
	wrapperKey: string,
	typeMap: Record<string, 'string' | 'number' | 'dateTime' | 'boolean'>,
) {
	const row: Record<string, any> = {};
	for (const f of coreItems || []) {
		if (!f?.fieldId) continue;
		const key = f.fieldId;
		const hint = typeMap[key];
		let val: any = f.value;

		if (hint === 'number') {
			if (val !== '' && val !== undefined && val !== null) {
				const n = Number(val);
				if (!Number.isNaN(n)) val = n;
			}
		} else if (hint === 'boolean') {
			if (typeof val === 'string') {
				const lc = val.toLowerCase();
				if (lc === 'true' || lc === '1' || lc === 'y') val = true;
				else if (lc === 'false' || lc === '0' || lc === 'n') val = false;
			}
		} else if (hint === 'dateTime') {
			if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
				val = normalizeDateMidnight(val);
			}
		}

		row[key] = val;
	}

	// normalize any explicitly known date-only fields to midnight
	const dateFields = dateFieldsByDoc[document] || [];
	for (const df of dateFields) {
		if (row[df] && typeof row[df] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(row[df])) {
			row[df] = normalizeDateMidnight(String(row[df]));
		}
	}

	// special mapping for status_code -> active (JmJob)
	if (document === 'JmJob' && (row as any).status_code) {
		(row as any).active = (row as any).status_code;
		delete (row as any).status_code;
	}

	return { [wrapperKey]: [row] };
}

export async function execHttpOperation(this: any, i: number, returnItems: Array<{ json: IDataObject }>) {
	const endpointParam = this.getNodeParameter('endpoint', i) as string;
	const [endpointRaw, selectedMethodRaw] = (endpointParam || '').split('::');
	const endpoint = endpointRaw || '';
	const selectedMethod = (selectedMethodRaw || '').toUpperCase();

	// Look up allowed methods for this endpoint from Swagger
	const all = loadXytechEndpoints();
	const found = all.find(e => e.value === endpoint);
	const validMethods = (found?.methods || []).map(m => m.toUpperCase());

	// Choose an effective HTTP method: encoded method if present, otherwise the first valid method (or GET)
	const effectiveMethod: HttpMethod = (
		(selectedMethod as HttpMethod) || (validMethods[0] as HttpMethod) || 'GET'
	);

	// Derive operation purely from the effective method and endpoint shape
	let operation: Operation;
	if (effectiveMethod === 'GET') {
		operation = /\{[^}]+}/.test(endpoint) || /=\{[^}]+}/.test(endpoint) ? 'GET_RECORD' : 'GET_LIST';
	} else if (effectiveMethod === 'POST') {
		operation = 'POST';
	} else if (effectiveMethod === 'PATCH') {
		operation = 'PATCH';
	} else if (effectiveMethod === 'DELETE') {
		operation = 'DELETE';
	} else {
		operation = 'PUT';
	}

	const document = this.getNodeParameter('document', i) as string;

	// Resolve the correct wrapper key from schema (req schema preferred), with sensible fallbacks
	const wrapperKey: string = (() => {
		const fromSchema = resolveWrapperKey(document, endpoint, effectiveMethod);
		if (fromSchema) return fromSchema;
		if (wrapperMap[document]) return wrapperMap[document];
		return toSnakeCase(document);
	})();

	const typeMap = loadFieldTypesForDocument(document, { endpoint, method: effectiveMethod });

	// fields
	const fields = this.getNodeParameter('fields.field', i, []) as Array<{ name: string; value: string }>;

	// Query
	const qs = ((this.getNodeParameter('customParams.param', i, []) as Array<{ key: string; val: string }>) || [])
		.reduce((acc: Record<string, string>, p) => { if (p?.key) acc[p.key] = p.val ?? ''; return acc; }, {});

	// Headers
	const hdrsCollection = this.getNodeParameter('headers', i, {}) as IDataObject;
	const headers = buildHeaders(hdrsCollection) as Record<string, string>;
	headers['Accept'] = headers['Accept'] || 'application/json';

	// Endpoint + Operation (with auto-reset if invalid)
	const allowedOps: Operation[] = [];
	const isRecordSig = /\{key\}=\{value\}/.test(found?.signature ?? '');
	if (validMethods.includes('GET')) allowedOps.push(isRecordSig ? 'GET_RECORD' : 'GET_LIST');
	if (validMethods.includes('POST')) allowedOps.push('POST');
	if (validMethods.includes('PATCH')) allowedOps.push('PATCH');
	if (validMethods.includes('DELETE')) allowedOps.push('DELETE');
	if (validMethods.includes('PUT')) allowedOps.push('PUT');

	let operationAdjustedFrom: string | undefined;
	if (!allowedOps.includes(operation)) {
		operationAdjustedFrom = operation;
		operation = allowedOps[0] ?? 'GET_LIST';
	}

	const method: HttpMethod =
		operation === 'GET_RECORD' || operation === 'GET_LIST' ? 'GET'
			: operation === 'POST' ? 'POST'
			: operation === 'PATCH' ? 'PATCH'
			: operation === 'PUT' ? 'PUT'
			: 'DELETE';

	// Build final endpoint (support GET Record on collection route via Fields)
	let finalEndpoint = endpoint;
	if (operation === 'GET_RECORD' && !isRecordPath(finalEndpoint)) {
		// Build /{Document}/k=v segments from the UI "fields"
		finalEndpoint = buildEndpoint(document, fields);
	}

	// Body for write methods (mutually exclusive: Core OR Custom JSON)
	let body: any = undefined;
	if (operation === 'POST' || operation === 'PATCH' || operation === 'PUT') {
		const bodyParam = (this.getNodeParameter('body', i, {}) as IDataObject) || {};
		const hasCore = !!(bodyParam as any).core;
		const hasCustom = !!(bodyParam as any).custom;
		if (hasCore && hasCustom) {
			throw new Error('Please choose either Body → Core Fields or Body → Custom JSON, not both.');
		}

		if (hasCore) {
			// Core: body.core.field.item[]
			let coreBag = ((((bodyParam as IDataObject).core as IDataObject)?.field as IDataObject)?.item as Array<{ fieldId: string; value: any }>) || [];

			// Merge Date Fields into coreBag so they benefit from the same type+wrapper handling
			const dateBag =
				(((((bodyParam as any).dateFields as IDataObject)?.dateField as IDataObject)?.item) as Array<{ fieldId: string; value: string }>) || [];
			if (Array.isArray(dateBag) && dateBag.length) {
				for (const it of dateBag) {
					if (it?.fieldId) coreBag.push({ fieldId: it.fieldId, value: it.value });
				}
			}

			body = buildBodyFromCore(document, coreBag, wrapperKey, typeMap);
		} else if (hasCustom) {
			// Custom: body.custom.payload (JSON)
			const custom = ((bodyParam as IDataObject).custom as IDataObject) || {};
			body = custom.payload as IDataObject;
		} else {
			// no body provided for write operation
			body = undefined;
		}
		headers['Content-Type'] = headers['Content-Type'] || 'application/json';
	}

	try {
		const res = await xytechRequest.call(this, method, finalEndpoint, body as unknown as IDataObject, qs, undefined, headers);
		const statusCode = (res && typeof (res as any).statusCode === 'number') ? (res as any).statusCode : undefined;

		returnItems.push({
			json: {
				ok: true,
				document,
				operation,
				...(operationAdjustedFrom ? { operationAdjustedFrom } : {}),
				endpoint: finalEndpoint,
				statusCode: statusCode ?? (res ? undefined : 204),
				request: { method, url: finalEndpoint, headers, qs, body },
				response: res ?? { status: 204, message: 'No Content' },
			},
		});
	} catch (err: any) {
		const statusCode = err?.statusCode ?? err?.response?.status ?? undefined;
		const responseBody = err?.response?.body ?? err?.body ?? undefined;
		returnItems.push({
			json: {
				ok: false,
				document,
				operation,
				endpoint: finalEndpoint,
				request: { method, url: finalEndpoint, headers, qs, body },
				error: {
					message: String(err?.message ?? err),
					statusCode,
					response: responseBody,
				},
			},
		});
	}
}
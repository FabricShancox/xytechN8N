// src/nodes/Xytech/operations/JmWoTransaction/patchJmWoTransaction.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// schema-backed field options
import { jmWoTransactionFieldOptions } from '../../schemas/JmWoTransaction.fields';

// UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
	addCustomFieldsToggle,
	createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// headers
import { customHeadersParameter } from '../../utils/parameters/ui/params.headers';

/** Helper to clone/retitle the fixedCollection for nested use */
function cloneForRecord(
	param: INodeProperties,
	name: string,
	displayName: string,
): INodeProperties {
	const p = { ...param } as INodeProperties;
	const optionsArray = p.options as INodePropertyCollection[] | undefined;

	p.name = name;
	p.displayName = displayName;
	p.placeholder = 'Add Field…';

	if (optionsArray && optionsArray.length > 0) {
		const first = { ...optionsArray[0] } as INodePropertyCollection;
		first.displayName = 'Add Field…';
		(p.options as INodePropertyCollection[])[0] = first;
	}
	return p;
}

// Create reusable field parameter for each record
const baseFieldsToUpdate = createFieldsToUpdateParameter(jmWoTransactionFieldOptions);
const recordFieldsToUpdate = cloneForRecord(baseFieldsToUpdate, 'recordFieldsToUpdate', 'Fields to Update');

export const jmWoTransactionPatchDescription: INodeProperties[] = [
	// --- Core: Parent Work Order ---
	{
		displayName: 'Work Order No',
		name: 'wo_no_seq',
		type: 'string',
		required: true,
		default: '',
		description: 'Parent Work Order number/sequence (e.g. 1139981-1)',
		displayOptions: {
			show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
		},
	},

	// --- Multi-record PATCH grouping ---
	{
		displayName: 'Transactions to Update',
		name: 'transactions',
		type: 'fixedCollection',
		description: 'Update one or more transactions by their trx_no',
		typeOptions: {
			multipleValues: true,
			sortable: true,
			multipleValueButtonText: 'Add Transaction',
			itemLabel: '={{$value.trx_no || "Transaction"}}',
		},
		default: {},
		options: [
			{
				name: 'transaction',
				displayName: 'Transaction',
				values: [
					{
						displayName: 'Transaction No (trx_no)',
						name: 'trx_no',
						type: 'string',
						required: true,
						default: '',
						placeholder: 'e.g. 1253982',
						description: 'Required transaction identifier (trx_no) to update.',
					},

					// Schema-driven update fields
					{ ...recordFieldsToUpdate },

					// Optional custom fields
					{
						...addCustomFieldsToggle,
						name: 'recordAddCustomFields',
						displayName: 'Add Custom Fields',
						description: 'Enable to include custom fields for this transaction update.',
					},
					{
						...createCustomFieldsCollection,
						name: 'recordCustomFields',
						displayName: 'Custom Fields',
						displayOptions: { show: { recordAddCustomFields: [true] } },
					},
				],
			},
		],
		displayOptions: {
			show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
		},
	},
	// --- Optional headers ---
	{
		...customHeadersParameter,
		displayOptions: {
			show: { resource: ['jmWoTransaction'], operation: ['patchJmWoTransaction'] },
		},
	},
];
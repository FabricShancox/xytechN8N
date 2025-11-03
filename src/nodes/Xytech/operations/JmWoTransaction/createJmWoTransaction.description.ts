// src/nodes/Xytech/operations/JmWoTransaction/createJmWoTransaction.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for JmWoTransaction
import { jmWoTransactionFieldOptions } from '../../schemas/JmWoTransaction.fields';

// Reuse shared UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
	addCustomFieldsToggle,
	createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// Optional: request-level headers (if needed)
import { customHeadersParameter } from '../../utils/parameters/ui/params.headers';

/** Helper to clone/retitle the fixedCollection for nested record use */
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

// Create reusable “Additional Fields” parameter for each transaction
const baseAdditionalFields = createFieldsToUpdateParameter(jmWoTransactionFieldOptions);
const recordAdditionalFields = cloneForRecord(
	baseAdditionalFields,
	'recordAdditionalFields',
	'Additional Fields',
);

export const jmWoTransactionCreateDescription: INodeProperties[] = [
	// --- Core: Parent Work Order ---
	{
		displayName: 'Work Order No',
		name: 'wo_no_seq',
		type: 'string',
		required: true,
		default: '',
		description: 'Parent Work Order number/sequence (e.g. 1139978-1)',
		displayOptions: {
			show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
		},
	},

	// --- New Multi-record Transactions ---
	{
		displayName: 'Transactions',
		name: 'transactions',
		type: 'fixedCollection',
		description: 'Add one or more resource transactions',
		typeOptions: {
			multipleValues: true,
			sortable: true,
			multipleValueButtonText: 'Add Transaction',
			itemLabel: '={{$value.resource_code || "Transaction"}}', // show code as header
		},
		default: {},
		options: [
			{
				name: 'transaction',
				displayName: 'Transaction',
				values: [
					{
						displayName: 'Resource Code',
						name: 'resource_code',
						type: 'string',
						required: true,
						default: '',
						placeholder: 'e.g. SHANCOX',
						description:
							'Required. Will be sent as { resource_code: { resource_code: "..." } }',
					},
					{
						displayName: 'Group Code',
						name: 'group_code',
						type: 'string',
						default: '',
						placeholder: 'Optional group code (e.g. SHXMIT)',
						description:
							'Optional. If set, will be included for this resource only.',
					},

					// Schema-backed fields per transaction
					{ ...recordAdditionalFields },

					// Custom fields toggle + collection
					{
						...addCustomFieldsToggle,
						name: 'recordAddCustomFields',
						displayName: 'Add Custom Fields',
						description:
							'Enable to add fields not present in the JmWoTransaction schema',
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
			show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
		},
	},

	// --- Optional request-level headers ---
	{
		...customHeadersParameter,
		displayOptions: {
			show: { resource: ['jmWoTransaction'], operation: ['createJmWoTransaction'] },
		},
	},
];
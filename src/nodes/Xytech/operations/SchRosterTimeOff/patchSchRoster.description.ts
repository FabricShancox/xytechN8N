// src/nodes/Xytech/operations/SchRosterTimeOff/patchSchRosterTimeOff.description.ts
import type { INodeProperties, INodePropertyCollection } from 'n8n-workflow';

// Schema-backed field options for SchRosterTimeOff
import { schRosterTimeOffFieldOptions } from '../../schemas/SchRosterTimeOff.fields';

// UI builders
import { createFieldsToUpdateParameter } from '../../utils/parameters/ui/params.fields';
import {
	addCustomFieldsToggle,
	createCustomFieldsCollection,
} from '../../utils/parameters/ui/params.ui';

// Optional headers
import { customHeadersParameter } from '../../utils/parameters/ui/params.headers';

/** Helper to rename/retitle the fixedCollection parameter */
function retitleParameter(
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

// ✅ Pass FieldOptionsFn directly (do NOT wrap in a function)
const baseFieldsToUpdate = createFieldsToUpdateParameter(schRosterTimeOffFieldOptions);
const fieldsToUpdateParam = retitleParameter(baseFieldsToUpdate, 'additionalFields', 'Fields to Update');

export const schRosterTimeOffPatchDescription: INodeProperties[] = [
	// --- Required identifier ---
	{
		displayName: 'Transaction No',
		name: 'trx_no',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 1253982',
		description: 'Transaction number (trx_no) for the roster entry to update.',
		displayOptions: {
			show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
		},
	},

	// --- Schema-backed fields ---
	{
		...fieldsToUpdateParam,
		displayOptions: {
			show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
		},
	},

	// --- Optional custom fields ---
	{
		...addCustomFieldsToggle,
		displayName: 'Add Custom Fields',
		description: 'Enable to include custom fields not in the SchRosterTimeOff schema.',
		displayOptions: {
			show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
		},
	},
	{
		...createCustomFieldsCollection,
		displayName: 'Custom Fields',
		displayOptions: {
			show: {
				resource: ['schRosterTimeOff'],
				operation: ['patchSchRosterTimeOff'],
				addCustomFields: [true],
			},
		},
	},

	// --- Optional headers ---
	{
		...customHeadersParameter,
		displayOptions: {
			show: { resource: ['schRosterTimeOff'], operation: ['patchSchRosterTimeOff'] },
		},
	},
];
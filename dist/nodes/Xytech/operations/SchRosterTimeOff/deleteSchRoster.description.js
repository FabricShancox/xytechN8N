"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schRosterTimeOffDeleteDescription = void 0;
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
exports.schRosterTimeOffDeleteDescription = [
    {
        displayName: 'Transaction No',
        name: 'trx_no',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1253984',
        description: 'The roster time-off transaction number to delete.',
        displayOptions: { show: { resource: ['schRosterTimeOff'], operation: ['deleteSchRosterTimeOff'] } },
    },
    // Optional request-level parameters
    {
        displayName: 'Parameters',
        name: 'deleteParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['schRosterTimeOff'], operation: ['deleteSchRosterTimeOff'] } },
        options: [
            params_headers_1.customHeadersParameter,
            params_headers_1.customQueryParamsParameter,
        ],
    },
];

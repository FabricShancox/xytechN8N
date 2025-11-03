"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionDeleteDescription = void 0;
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
exports.jmWoTransactionDeleteDescription = [
    {
        displayName: 'Work Order No',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1139981-1',
        description: 'Parent Work Order key used in the endpoint path.',
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
    },
    {
        displayName: 'Transaction No',
        name: 'trx_no',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1253984',
        description: 'The transaction number to delete.',
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
    },
    // Optional request-level parameters
    {
        displayName: 'Parameters',
        name: 'deleteParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['deleteJmWoTransaction'] } },
        options: [
            // You typically don’t need SaveArgument for DELETE on this endpoint,
            // so we only expose custom headers & query params for flexibility.
            params_headers_1.customHeadersParameter,
            params_headers_1.customQueryParamsParameter,
        ],
    },
];

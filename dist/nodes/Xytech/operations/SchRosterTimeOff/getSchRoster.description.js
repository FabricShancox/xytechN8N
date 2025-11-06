"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jmWoTransactionGetDescription = void 0;
const JmWoTransaction_fields_1 = require("../../schemas/JmWoTransaction.fields");
// ⬅️ Import modular UI fragments
const params_parameters_1 = require("../../utils/parameters/ui/params.parameters");
const params_headers_1 = require("../../utils/parameters/ui/params.headers");
const params_fields_1 = require("../../utils/parameters/ui/params.fields");
// Build result-columns selector from the JmWoTransaction schema
const resultColumnsStandardFieldsParameter = (0, params_fields_1.createResultColumnsStandardFields)(JmWoTransaction_fields_1.jmWoTransactionFieldOptions);
exports.jmWoTransactionGetDescription = [
    // Required identifiers
    {
        displayName: 'Work Order No/Seq',
        name: 'wo_no_seq',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1139981-1',
        description: 'Parent Work Order key used in the endpoint path.',
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
    },
    {
        displayName: 'Transaction No',
        name: 'trx_no',
        type: 'string',
        required: true,
        default: '',
        placeholder: 'e.g. 1253984',
        description: 'The transaction number to retrieve.',
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
    },
    // 👇 Result Columns UI (top-level)
    // {
    //   ...useCustomResultColumnsToggle,
    //   displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
    // },
    // {
    //   ...resultColumnsStandardFieldsParameter,
    //   description:
    //     'Fields from the JmWoTransaction schema to include under "jm_wo_transaction".',
    //   displayOptions: {
    //     show: {
    //       resource: ['jmWoTransaction'],
    //       operation: ['getJmWoTransaction'],
    //       useCustomResultColumns: [false],
    //     },
    //   },
    // },
    // {
    //   ...resultColumnsCustomField,
    //   displayOptions: {
    //     show: {
    //       resource: ['jmWoTransaction'],
    //       operation: ['getJmWoTransaction'],
    //       useCustomResultColumns: [true],
    //     },
    //   },
    // },
    // Optional parameters (grouped)
    {
        displayName: 'Parameters',
        name: 'getRecordParameters',
        type: 'collection',
        placeholder: 'Optional parameters',
        default: {},
        displayOptions: { show: { resource: ['jmWoTransaction'], operation: ['getJmWoTransaction'] } },
        options: [
            // fetch options
            params_parameters_1.alternateKeyHandlingParameter,
            params_parameters_1.nullValueHandlingParameter,
            // common request options
            params_headers_1.saveArgumentParameter, // keep for parity; not typically needed for GET but harmless
            params_headers_1.customQueryParamsParameter,
            params_headers_1.customHeadersParameter,
        ],
    },
];

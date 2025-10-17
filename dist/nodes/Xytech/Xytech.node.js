"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Xytech = void 0;
const descriptions_1 = require("./descriptions");
const getJob_execute_1 = require("./operations/jobs/getJob.execute");
const getJobList_execute_1 = require("./operations/jobs/getJobList.execute");
const createJob_execute_1 = require("./operations/jobs/createJob.execute");
const patchJob_execute_1 = require("./operations/jobs/patchJob.execute");
const deleteJob_execute_1 = require("./operations/jobs/deleteJob.execute");
const putJob_execute_1 = require("./operations/jobs/putJob.execute");
class Xytech {
    constructor() {
        this.description = {
            displayName: 'Xytech',
            name: 'xytech',
            icon: 'file:xytech.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
            description: 'Xytech integration',
            defaults: { name: 'Xytech' },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [{ name: 'xytechApi', required: true }],
            properties: descriptions_1.properties,
        };
    }
    async execute() {
        const items = this.getInputData();
        const out = [];
        for (let i = 0; i < items.length; i++) {
            const resource = this.getNodeParameter('resource', i);
            const operation = this.getNodeParameter('operation', i);
            if (resource === 'jobs' && operation === 'patchJob') {
                const result = await patchJob_execute_1.execPatchJob.call(this, i);
                out.push(...result);
                continue;
            }
            if (resource === 'jobs' && operation === 'getJob') {
                out.push(...(await getJob_execute_1.execGetJob.call(this, i)));
                continue;
            }
            if (resource === 'jobs' && operation === 'getJobList') {
                out.push(...(await getJobList_execute_1.execGetJobList.call(this, i)));
                continue;
            }
            if (resource === 'jobs' && operation === 'createJob') {
                out.push(...(await createJob_execute_1.execCreateJob.call(this, i)));
                continue;
            }
            if (resource === 'jobs' && operation === 'deleteJob') {
                await deleteJob_execute_1.execDeleteJob.call(this, i, out);
                continue;
            }
            if (resource === 'jobs' && operation === 'putJob') {
                await putJob_execute_1.execPutJob.call(this, i, out);
                continue;
            }
            out.push({ json: { ok: false, error: `Not implemented: ${resource}/${operation}` } });
        }
        return [out];
    }
}
exports.Xytech = Xytech;

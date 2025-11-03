"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.execDeleteSchGroup = execDeleteSchGroup;
const transport_1 = require("../../transport");
const parameters_1 = require("../../utils/parameters"); // Assuming applyCustomParams is available here
async function execDeleteSchGroup(i, returnItems) {
    const groupCode = this.getNodeParameter('group_code', i);
    if (!groupCode || String(groupCode).trim() === '') {
        throw new Error('Group Code) is required.');
    }
    const gp = this.getNodeParameter('deleteParameters', i, {}) || {};
    // Build headers (auth + SaveArgument + any custom headers)
    const headers = ((0, transport_1.buildHeaders)(gp) || {});
    // Query params (optional)
    const qs = {};
    // Simplified custom query param extraction using the utility function
    (0, parameters_1.applyCustomParams)(gp, qs);
    const endpoint = `/SchGroup/group_code=${encodeURIComponent(groupCode)}`;
    const res = await transport_1.xytechRequest.call(this, 'DELETE', endpoint, undefined, qs, undefined, headers);
    const statusCode = (res && typeof res.statusCode === 'number') ? res.statusCode : undefined;
    returnItems.push({
        json: {
            ok: true,
            group_code: groupCode,
            endpoint,
            statusCode: statusCode ?? (res ? undefined : 204),
            request: {
                method: 'DELETE',
                url: endpoint,
                headers,
                qs,
            },
            response: res ?? { status: 204, message: 'No Content' },
        },
    });
}

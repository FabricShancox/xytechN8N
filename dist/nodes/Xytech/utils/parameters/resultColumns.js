"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildResultColumnsRecord = buildResultColumnsRecord;
exports.buildResultColumnsList = buildResultColumnsList;
const normalize_1 = require("./normalize");
/**
 * Build resultColumns for Get Job (record): { "jm_job": [ ... ], "<sub>": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsSubTables: { table: [{ tableName, columns: { column: [{ field }] } }] } (builder, optional)
 *  - resultColumnsCustom: JSON/string (custom)
 */
function buildResultColumnsRecord(i) {
    const mode = this.getNodeParameter('resultColumnsMode', i, 'builder') || 'builder';
    if (mode === 'custom') {
        try {
            const custom = this.getNodeParameter('resultColumnsCustom', i, undefined);
            return (0, normalize_1.normalizeJsonParam)(custom, '{"jm_job":["job_no","job_desc"]}');
        }
        catch {
            return undefined;
        }
    }
    // Builder mode
    const rc = {};
    let hasAny = false;
    const LCols = this.getNodeParameter('resultColumnsL', i, []) || [];
    if (Array.isArray(LCols) && LCols.length) {
        rc['jm_job'] = LCols;
        hasAny = true;
    }
    const subRoot = this.getNodeParameter('resultColumnsSubTables', i, {}) || {};
    const subTables = (subRoot.table || []);
    for (const t of subTables) {
        const tableName = (t.tableName || '').trim();
        if (!tableName)
            continue;
        const cols = t.columns?.column || [];
        const names = cols.map((c) => (c.field || '').trim()).filter(Boolean);
        if (names.length) {
            rc[tableName] = names;
            hasAny = true;
        }
    }
    return hasAny ? JSON.stringify(rc) : undefined;
}
/**
 * Build resultColumns for Get Job List: { "L": [ ... ] }
 * Reads TOP-LEVEL UI fields via this.getNodeParameter(...):
 *  - resultColumnsMode: 'builder' | 'custom'
 *  - resultColumnsL: string[] (builder)
 *  - resultColumnsCustom: JSON/string (custom)
 */
function buildResultColumnsList(i) {
    const mode = this.getNodeParameter('resultColumnsMode', i, 'builder') || 'builder';
    if (mode === 'custom') {
        try {
            const custom = this.getNodeParameter('resultColumnsCustom', i, undefined);
            return (0, normalize_1.normalizeJsonParam)(custom, '{"L":["job_no","job_desc"]}');
        }
        catch {
            return undefined;
        }
    }
    // Builder mode
    const cols = this.getNodeParameter('resultColumnsL', i, []) || [];
    if (!Array.isArray(cols) || cols.length === 0)
        return undefined; // no resultColumns -> full payload
    return JSON.stringify({ L: cols });
}

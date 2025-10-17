"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapIncludeIgnore = mapIncludeIgnore;
/** Map boolean → 'include' | 'ignore' (default ignore) */
function mapIncludeIgnore(v) {
    return v === true ? 'include' : 'ignore';
}

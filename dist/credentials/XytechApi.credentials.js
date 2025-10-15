"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.XytechApi = void 0;
class XytechApi {
    constructor() {
        this.name = 'xytechApi';
        this.displayName = 'Xytech API';
        this.properties = [
            { displayName: 'Base URL', name: 'baseUrl', type: 'string', default: '', placeholder: 'https://xytech.example.com', required: true },
            { displayName: 'Username', name: 'username', type: 'string', default: '', required: true },
            { displayName: 'Password', name: 'password', type: 'string', typeOptions: { password: true }, default: '', required: true },
        ];
    }
}
exports.XytechApi = XytechApi;

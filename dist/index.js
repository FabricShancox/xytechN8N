"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.credentials = exports.nodes = void 0;
const Xytech_node_1 = require("./nodes/Xytech/Xytech.node");
const XytechApi_credentials_1 = require("./credentials/XytechApi.credentials");
exports.nodes = [new Xytech_node_1.Xytech()];
exports.credentials = [XytechApi_credentials_1.XytechApi];

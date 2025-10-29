// scripts/generate-codex.mjs
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(process.cwd(), 'src/nodes/Xytechv2');
const SPEC_DIR = path.join(process.cwd(), 'api-specs/AllSwaggerJson');
const OUT = path.join(ROOT, 'codex.generated.ts');

function loadJson(fp) {
  try { return JSON.parse(fs.readFileSync(fp, 'utf8')); } catch { return null; }
}
function normalizeRouteSignature(route) {
  let sig = route;
  sig = sig.replace(/\{[^}]+\}=\{[^}]+\}/g, '{key}={value}');
  sig = sig.replace(/\{[^}]+\}/g, '{key}');
  sig = sig.replace(/\/+/g, '/');
  return sig;
}

// Name shown in Actions
function makeActionName(doc, summary, method) {
  const s = (summary || '').replace(/\.$/, '');
  return s ? `${doc} ${s}` : `${doc} ${method}`;
}

// Value written into `operation` param (we’ll resolve this later)
function makeActionValue(doc, route, method) {
  return `${doc}::${route}::${method.toUpperCase()}`;
}

const resources = {};              // { [doc]: { actions: [{name, value}] } }
const actionMap = {};              // { [actionValue]: { document, endpoint, method } }
const subcats = { Xytech: [] };    // used by codex.categories/subcategories

const files = fs.readdirSync(SPEC_DIR).filter(f => f.endsWith('.json'));
for (const f of files) {
  const docName = f.replace(/\.json$/, ''); // e.g. JmWorkOrder_v2
  const json = loadJson(path.join(SPEC_DIR, f));
  if (!json || !json.paths) continue;

  const actions = [];
  for (const [route, ops] of Object.entries(json.paths)) {
    const methods = Object.keys(ops || {});
    for (const m of methods) {
      const M = m.toUpperCase();
      const summary = typeof ops[m]?.summary === 'string' ? ops[m].summary.trim() : '';
      const actionName = makeActionName(docName, summary, M);
      const actionValue = makeActionValue(docName, route, M);
      actions.push({ name: actionName, value: actionValue });
      actionMap[actionValue] = { document: docName, endpoint: route, method: M };
    }
  }

  if (actions.length) {
    resources[docName] = { actions };
    subcats.Xytech.push(docName);
  }
}

const fileContent =
`// AUTO-GENERATED. Do not edit by hand.
// Generated from api-specs/AllSwaggerJson by scripts/generate-codex.mjs

export const xytechCodex = {
  codex: {
    categories: ['Xytech'],
    subcategories: ${JSON.stringify(subcats, null, 2)},
    resources: ${JSON.stringify(resources, null, 2)},
    operationSubtree: { resource: 'resource', operation: 'operation' }
  },
  // Lookup for execute()
  actionMap: ${JSON.stringify(actionMap, null, 2)}
};

export type ActionKey = keyof typeof xytechCodex.actionMap;
`;

fs.writeFileSync(OUT, fileContent, 'utf8');
console.log(`✅ Wrote ${OUT}`);
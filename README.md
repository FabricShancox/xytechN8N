# n8n-nodes-xytech

An [n8n](https://n8n.io) community node for the **Xytech** REST API (v2). Read, create, update and delete Xytech jobs, work orders, transactions, scheduling resources and groups, rosters and contacts from your n8n workflows.

- [Installation](#installation)
- [Credentials](#credentials)
- [Resources and operations](#resources-and-operations)
- [Common options](#common-options)
- [Output](#output)
- [Known limitations](#known-limitations)
- [Development](#development)

## Installation

### Community Nodes (recommended)

Requires a self-hosted n8n instance and an owner or admin account.

1. In n8n, open **Settings → Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-xytech` and confirm.

The **Xytech** node then appears in the node panel.

To upgrade, open **Settings → Community Nodes** and select **Update** next to the package.

### Manual install (private or air-gapped servers)

```bash
# on the n8n host (in Docker: /home/node/.n8n/custom)
mkdir -p ~/.n8n/custom && cd ~/.n8n/custom
npm install n8n-nodes-xytech
```

Restart n8n afterwards.

## Credentials

Create a **Xytech API** credential in n8n:

| Field    | Description                                                                                       |
| -------- | ------------------------------------------------------------------------------------------------- |
| Base URL | Your Xytech API root up to and including the database, e.g. `https://xytech.example.com/<instance>/api/v2/database/<DATABASE>`. No trailing slash needed. |
| Username | Xytech user with API access.                                                                      |
| Password | That user's password.                                                                             |

Requests use HTTP Basic authentication. Credentials are stored encrypted by n8n and are never included in node output.

## Resources and operations

| Resource                   | Xytech object      | Operations                                              |
| -------------------------- | ------------------ | ------------------------------------------------------- |
| **Jobs**                   | `JmJob`            | Create, Get, Update, List, Delete                       |
| **Work Order**             | `JmWorkOrder`      | Create, Get, Update, List, Delete, Restore              |
| **Work Order Transaction** | `JmWoTransaction`  | Create, Get, Update, List, Delete                       |
| **Rosters**                | `SchRosterTimeOff` | Create, Update, Delete                                  |
| **Scheduling Resource**    | `SchResource`      | Create, Get, Update, List, Delete                       |
| **Scheduling Group**       | `SchGroup`         | Create, Get, Update, List, Delete                       |
| **Contact**                | `SysContactFacade` | Create Company, Create Individual, Contact List, Get Contact, Get User, Get Employee, Get Vendor, Update Contact, Update User, Update Employee, Update Vendor |

Operation meanings:

- **Create**: `POST` a new record.
- **Get**: fetch one record by its key (for example job number or work order number).
- **Update**: `PATCH` only the fields you supply.
- **List**: search records with a query, sort and column selection.
- **Delete**: remove a record. **Restore** (work orders) undoes a delete.

Field pickers are generated from the Xytech OpenAPI schemas bundled with the package, so you choose fields by name instead of typing them.

The node is marked `usableAsTool`, so it can also be attached to an n8n **AI Agent** as a tool.

## Common options

Most operations share these options:

- **Query (Builder)** (List): add conditions as *field / operator / value*. Supported operators:
  `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$like`, `$likeand`, `$in`, `$notin`, `$range` (from/to).
- **Sort** (List): one or more fields, ascending or descending.
- **Result Columns**: limit the fields returned to the ones you need.
- **Additional Fields** (Create / Update): set any other schema field on the record.
- **Custom Headers**: send extra HTTP headers, such as Xytech save arguments.

Every request adds `validateQueryParameters=false`.

## Output

Each input item produces one output item shaped like:

```json
{
  "ok": true,
  "data": { "...": "Xytech response body" },
  "meta": { "statusCode": 200, "headers": {} },
  "_debug": { "requestUrl": "...", "requestBody": {}, "responseStatus": 200 }
}
```

- `ok` is `false` for non-2xx responses; check it in an **IF** node. If Xytech can't be reached (timeout, connection refused), `meta.statusCode` is empty and `data.error` holds the message.
- `_debug` shows the request URL, headers and body sent, to help with troubleshooting. It never contains your username or password, but it does show your Base URL and any custom headers.
- With **Settings → On Error → Continue** on the node, a failed item outputs `{ "ok": false, "error": "..." }` and the workflow carries on.

## Known limitations

- **Rosters → Get** and **Rosters → List** are shown in the operation list but not implemented yet. They return `Not implemented: schRosterTimeOff/...`.
- Only Basic authentication is supported.

## Development

```bash
pnpm install
pnpm build          # compiles TypeScript to dist/ and copies the icon
```

Project layout:

```
src/
  credentials/XytechApi.credentials.ts   # Base URL, username, password
  nodes/Xytech/
    Xytech.node.ts                       # node definition and routing
    descriptions.ts                      # resource and operation menus
    operations/<Object>/                 # one .description.ts and .execute.ts per operation
    schemas/                             # field options built from the OpenAPI specs
    transport.ts                         # HTTP calls to Xytech
api-specs/AllSwaggerJson/                # Xytech OpenAPI specs (loaded at runtime)
```

To test locally against an n8n instance, link the package into `~/.n8n/custom`:

```bash
pnpm build
cd ~/.n8n/custom && npm link /path/to/this/repo
```

Then restart n8n.

### Publishing

1. Bump `version` in `package.json`.
2. Run `npm publish --access public --auth-type=web`. This rebuilds automatically through `prepublishOnly`.

## License

MIT

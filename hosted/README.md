# Hosted AIS Group Design server

The read-only MCP at `https://design.aisgroup.ai/mcp` (also `aisgroup-design.web.app/mcp`), for developers and claude.ai. It answers by what you download; rendering stays in the plugin's local `studio` server.

| Surface | Tool | Downloads |
| --- | --- | --- |
| Code | `design_code` | Tailwind v4 theme, Vue component search, source and examples (`@aisgroup/design`), website components (`@aisgroup/web`), the PrimeVue kit `@aisgroup/design/primevue` (`kind=primevue`: no `name`, its items; `readme`, `preset`, `theme`, `tokens`, that file; an item, its `Ais*` source and its examples written with the kit), the Vuetify adapter (`name`: `preset`, `base`, `readme`, `tokens`), the PrimeVue, Vuetify and icon migration maps (`kind=migration`) |
| Assets | `design_assets` | Logos, favicons, the five decorative patterns and backgrounds, the Rosepetal and Cubit mascots, approved media, fonts |
| Examples | `design_examples` | Document HTML and PDFs, product component views, approved images |
| Standards | `design_standards` | Tokens (DTCG, CSS, JS), guide search and sections, brand rules in en, es and ca |

`design_standards.kind` selects `tokens` (default), `guidelines` or `rules`. Every tool is read-only. Each tool answer is capped at 20 KB. Also `GET /files/…` (the downloads, local runs only) and `GET /health`.

Two mascots are approved, Rosepetal and Cubit, with their Blender and web models: `design_assets` with `kind=mascot`. Illustrations, other mascots and 3D models are held back by decision: the illustration and 3D model slots return an empty list and that status. Machine CAD and model files are rejected by both the snapshot builder and the download handler.

## Skills over MCP

The same endpoint advertises the [MCP Skills extension](https://modelcontextprotocol.io/extensions/skills/overview). A compatible client can discover AIS workflows and load their instructions and supporting Markdown on demand. A client with tool support alone can still use `design_standards` to search the guide. Rendering, editable templates and private media stay in the local plugin.

The build validates the public guide snapshot after download filtering. Each canonical `SKILL.md` becomes one entry. The guide section index covers only part of the plugin, so the catalogue also includes production skills with no section. Aliases never appear as separate skills. Shared pages are packaged inside each skill so clients can verify them by digest. The SDK indexes these files once per server instance. Requests only read the resulting in-memory catalogue.

To check a release, connect to the endpoint and verify the following.

1. Server discovery advertises `resources` and `io.modelcontextprotocol/skills`. Follow `nextCursor` on `skills/list` until it is absent.
2. Use `skills/get` with `skill://ais-group-design/brand-video/SKILL.md`. Read that URI and the listed `references/workflow.md` with `resources/read`. The latter includes the walkthrough instructions. Clients can also browse with `resources/directory/read`.
3. Check that `tools/list` still returns the four tools above. Run `npm test -w hosted` locally to check every skill file and relative link with the official client.

Publish changes through the normal guide deployment. Clients discover the new snapshot when they refresh or reconnect. Client support, organisation settings and approval rules determine whether a skill loads. Update the plugin separately for changes to Studio or its local scripts.

## Build and run

The server reads only `hosted/data/`, a snapshot of the built guide (`guide/dist`), the curated media library (`library/`), each component's examples (`packages/design/examples/`), the PrimeVue kit (`packages/design/primevue/`, as `primevue-kit.json`) and the migration maps (`packages/vue-themes/migration/{primevue,vuetify,icons}.json`; the build fails without them). `library/downloads.json` is the same selection offered on the guide's Downloads page: it adds rights metadata without duplicating files and includes official intros and posters. Stock entries link to the photographer's source under its licence; their originals are not copied or served as AIS files. Do not replace the expanded library with an older review import. From the repo root:

```
npm run build -w guide      # the guide
npm run build -w hosted     # snapshot guide/dist into hosted/data/ (AIS_GUIDE_DIST=<built guide> for another build)
npm run start -w hosted     # http://localhost:8080/mcp
npm test -w hosted
```

Rebuild the snapshot whenever the guide changes. The build fails if a usage rule it quotes is no longer in the guide, or if a migration map is missing or not JSON.

## Deploy

It runs as the Firebase function `mcp` (`function.mjs`), behind the guide's hosting: `firebase.json` at the repo root rewrites `/mcp` to it and lists this folder as the functions source, so `npm run deploy:guide` (`firebase deploy --only hosting:aisgroup-design,functions:mcp`) publishes both (see the root README). Firebase only uploads a functions source inside the folder that holds `firebase.json`, which is why it lives at the root, and it matches `ignore` against absolute paths, which is why those patterns start with `**/hosted/`. Of `data/downloads/*/` only `aisgroup-web/` and `vue-themes/` are uploaded, because `download-tools.mjs` loads them at start (with `data/migration/` and `data/component-examples.json`, which no pattern ignores); a new folder the server reads must be added to that exception, or the function fails to start. The predeploy step rebuilds `data/` from the built guide; the upload leaves out everything the guide already serves (logos, fonts, photos, downloads), so the function carries only the text it answers from.

The deploying account needs, on the `aisgroup-design` project: Firebase Admin, and **Service Account User** (`roles/iam.serviceAccountUser`) to act as the function's runtime service account. A project owner has both. The project is on the Blaze plan and its APIs are on.

The MCP is open: no token or secret. Anyone gets an answer, within the per-caller rate limit and at most two instances.

Cost: no instance runs while nobody calls it; one 256 MiB instance answers up to 80 calls at once; at most two instances. At a team's traffic this stays inside the free monthly allowance. After the first deploy, keep old build images from piling up in Artifact Registry with `firebase functions:artifacts:setpolicy`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `AIS_MCP_BASE_URL` | `https://aisgroup-design.web.app` in the function; unset locally | The public origin of every other link (install lines, `/r/…`, pages). Unset, links follow the request's host, or `x-forwarded-host` and `x-forwarded-proto` with `AIS_MCP_TRUST_PROXY=1` |
| `AIS_MCP_FILES_BASE` | `https://aisgroup-design.web.app` | Function only: where download links point (the guide's own files) |
| `AIS_MCP_TOKEN` | Local server only, unset (off) | When set, `/mcp` needs `Authorization: Bearer <token>` and anything else gets 401. The deployed function sets none: it is open. |
| `AIS_MCP_RATE_LIMIT` | `120` | Requests per minute per caller, per instance |
| `AIS_MCP_CORS_ORIGIN` | unset (off) | The one browser origin allowed to call it; any other browser origin is refused |
| `AIS_GUIDE_DIST` | `../guide/dist` | Build only: the built guide to snapshot |
| `AIS_MIGRATION_DIR` | `../packages/vue-themes/migration` | Build only: the folder of migration maps to snapshot (`tests/fixtures/migration` for a test build) |

Locally, `npm start -w hosted` serves the same handler on port 8080 with the snapshot's files at `/files/…` (`PORT`, `AIS_MCP_BASE_URL`, `AIS_MCP_TRUST_PROXY` apply there); `firebase emulators:start --only functions` from the repo root runs the function itself.

## Connect

```
claude mcp add --transport http ais-group-design https://design.aisgroup.ai/mcp
```

claude.ai custom connectors connect with the same address. To check a deploy, `tools/list` without any header must list the four tools; `/health` answers only on the function's own URL, since the hosting hands it `/mcp/health`.

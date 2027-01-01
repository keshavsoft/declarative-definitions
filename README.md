# declarative-definitions

[![npm version](https://img.shields.io/npm/v/declarative-definitions.svg)](https://www.npmjs.com/package/declarative-definitions)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/declarative-definitions/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/declarative-definitions)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](./package.json)

Zero-dependency JSON recipes that describe **how** to assemble UI components for the KeshavSoft JSON-to-DOM pipeline—without hardcoding templates, specs, or rendering logic.

---

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/declarative-definitions/](https://keshavsoft.github.io/declarative-definitions/)
- **Interactive Table Studio (V19 · Latest):** [docs/monaco/v19/raka/](./docs/monaco/v19/raka/)
- **Table Sections Walkthrough (V18):** [docs/monaco/v18/raka/](./docs/monaco/v18/raka/)
- **Interactive Explorer (V17):** [docs/monaco/v17/raka/](./docs/monaco/v17/raka/)
- **All Monaco Versions:** [docs/monaco/](./docs/monaco/)
- **Live JSON (`v13`):** [https://keshavsoft.github.io/declarative-definitions/json/v13/definitions.json](https://keshavsoft.github.io/declarative-definitions/json/v13/definitions.json)
- **npm:** [https://www.npmjs.com/package/declarative-definitions](https://www.npmjs.com/package/declarative-definitions)
- **GitHub:** [https://github.com/keshavsoft/declarative-definitions](https://github.com/keshavsoft/declarative-definitions)

### Story Chapters (`docs/`)
- [Overview](./docs/index.html)
- [01 · The Two Levels](./docs/01-the-two-levels.html)
- [02 · The Common Contract](./docs/02-the-common-contract.html)
- [03 · Body Only](./docs/03-body-only.html)
- [04 · Reading a Definition](./docs/04-reading-a-definition.html)
- [05 · The Definition Library](./docs/05-the-definition-library.html)
- [Study Series](./docs/Study/)

---

## Why This Repo Exists

Instead of duplicating assembly recipes inside every renderer or app, `declarative-definitions` acts as a single source of truth between the building-block catalogs and the runner:

```text
declarative-spec-base (starter skeletons)
  + declarative-instructions-single / multi (build steps)
  → declarative-definitions (recipes: 10 families · 28 variations)
  → json-renderers-run-instructions (executes a recipe into a full JSON UI spec)
```

---

## The Contract (`src/v13/` · `1.13.2`)

Every entry under `definitions[mainKey][subKey]` is a pure JSON recipe:

1. **`instructions-type`** *(required · 28/28)* — ordered list of `{ type: "single" | "multi", key }` steps to execute.
2. **`baseFromSpec`** *(optional · 27/28)* — starter skeleton key to clone from [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base). Omit it to start from an empty canvas.
3. **`instructions`** *(legacy · 26/28)* — parallel string list of step keys kept for older consumers (`table.bodyOnlyNoBase` and `menu.bs5Responsive` omit it).

**What changed in `v13` (`1.13.2`):**
- Added **`table.bodyOnlyNoBase`** — omits `baseFromSpec` so [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions) (`v25+`) starts from an empty `[]` canvas and emits pure `<tr>` rows for mounting directly inside an existing `<tbody>` (zero nested `<table>`).

```json
{
  "instructions-type": [
    {
      "type": "single",
      "key": "buildBody"
    }
  ]
}
```

### Component Families Included (10 families · 28 variations)
`table`, `select`, `dataList`, `searchInput`, `form`, `accordion`, `card`, `list`, `menu`, `htmlPage`.

---

## Three Ways to Use It

### 1. npm package (ESM)
```bash
npm install declarative-definitions
```

```javascript
import definitions from "declarative-definitions";

// Full table wrapper + colgroup + header + body
console.log(definitions.table.simple);

// Bare rows only (no baseFromSpec — pairs with run-instructions v25+)
console.log(definitions.table.bodyOnlyNoBase);
```

### 2. Live GitHub Pages JSON (zero-build browser ESM)
```javascript
const DEFINITIONS_URL = "https://keshavsoft.github.io/declarative-definitions/json/v13/definitions.json";
const { default: definitions } = await import(DEFINITIONS_URL, { with: { type: "json" } });
```

### 3. Prebuilt browser bundle (`window.ks` global)
```html
<script type="module" src="https://keshavsoft.github.io/declarative-definitions/dist/v13/min.js"></script>
<script type="module">
  console.log(globalThis.ks.declarative.definitions.meta);
  console.log(globalThis.ks.declarative.definitions.data.table.bodyOnlyNoBase);
</script>
```

---

## Source & Build Sync

- **Source of truth:** `src/v13/definitions.json` (exported via `src/index.js`).
- **Sync JSON to GitHub Pages:** `npm run build:json` copies the highest `src/v*` folder's JSON files to `docs/json/v*`.
- **Full build:** `npm run build` runs `@keshavsoft/build-cli` (producing `docs/dist/v*/min.js`) and then `npm run build:json`.

---

## Ecosystem

- [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base) — base canvas specs referenced by `baseFromSpec`
- [`declarative-spec`](https://www.npmjs.com/package/declarative-spec) — reusable node templates
- [`declarative-instructions-single`](https://www.npmjs.com/package/declarative-instructions-single) / [`declarative-instructions-multi`](https://www.npmjs.com/package/declarative-instructions-multi) — step instruction catalogs
- [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions) — executes definitions into completed JSON UI specs

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)

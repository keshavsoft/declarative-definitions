# declarative-definitions

[![npm version](https://img.shields.io/npm/v/declarative-definitions.svg)](https://www.npmjs.com/package/declarative-definitions)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/declarative-definitions/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/declarative-definitions)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](./package.json)

High-level declarative UI component blueprints and assembly contracts for the KeshavSoft JSON-to-DOM compiler pipeline.

---

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/declarative-definitions/](https://keshavsoft.github.io/declarative-definitions/)
- **npm:** [https://www.npmjs.com/package/declarative-definitions](https://www.npmjs.com/package/declarative-definitions)
- **GitHub:** [https://github.com/keshavsoft/declarative-definitions](https://github.com/keshavsoft/declarative-definitions)
- **Interactive Monaco Viewer:** [docs/monaco/index.html](./docs/monaco/index.html)

### Story Chapters (`docs/`)
- [Overview](./docs/index.html)
- [01 · The Two Levels](./docs/01-the-two-levels.html)
- [02 · The Common Contract](./docs/02-the-common-contract.html)
- [03 · Body Only](./docs/03-body-only.html)
- [04 · Reading a Definition](./docs/04-reading-a-definition.html)
- [05 · The Definition Library](./docs/05-the-definition-library.html)
- [Study Series](./docs/Study/index.html)

---

## The Story (`src/v13/`)

Each entry under `definitions[mainKey][subKey]` is a pure JSON recipe telling [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions):

1. **`baseFromSpec`** *(optional)* — which starter skeleton to clone from [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base).
2. **`instructions-type`** — ordered list of `{ type: "single" | "multi", key }` steps to execute.

**What changed in `v13` (`1.13.1`):**
- Added **`table.bodyOnlyNoBase`** — omits `baseFromSpec` so [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions) (`v25+`) starts from an empty `[]` canvas and emits pure `<tr>` rows for mounting directly inside an existing `<tbody>` (zero nested `<table>`).

---

## Install

```bash
npm install declarative-definitions
```

## Usage

```javascript
import definitions from "declarative-definitions";

// Full table wrapper + colgroup + header + body
console.log(definitions.table.simple);

// Bare rows only (no baseFromSpec — pairs with run-instructions v25+)
console.log(definitions.table.bodyOnlyNoBase);
```

### Example: `table.bodyOnlyNoBase` (`src/v13/definitions.json`)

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

### Component Families Included
`table`, `select`, `dataList`, `searchInput`, `form`, `accordion`, `card`, `list`, `menu`, `htmlPage`.

---

## Ecosystem

- [`declarative-spec-base`](https://www.npmjs.com/package/declarative-spec-base) — base canvas specs referenced by `baseFromSpec`
- [`declarative-spec`](https://www.npmjs.com/package/declarative-spec) — reusable node templates
- [`declarative-instructions-single`](https://www.npmjs.com/package/declarative-instructions-single) / [`declarative-instructions-multi`](https://www.npmjs.com/package/declarative-instructions-multi) — step instruction catalogs
- [`json-renderers-run-instructions`](https://www.npmjs.com/package/json-renderers-run-instructions) — executes definitions into completed JSON UI specs

## License

MIT © [KeshavSoft](https://github.com/keshavsoft)

# @grucloud/yaml

Reads YAML documents, such as Kubernetes manifests. It only reads: it does not write YAML.

```js
import { load, loadAll, loadJson } from "@grucloud/yaml";

load("name: web\nports: [80, 443]"); // { name: "web", ports: [80, 443] }

loadAll("kind: Service\n---\nkind: Deployment"); // [{ kind: "Service" }, { kind: "Deployment" }]
```

- `loadAll(text)` gives the values of all the documents.
- `load(text)` gives the value of the only document, `undefined` when there is none, and fails when there are several.
- `loadJson(text)` is like `load`, with only the types of JSON: a date stays a text, and `<<` is a key like the others.

A text that is not valid fails with the line number: `YAML: a duplicated key at line 12`.

## What it reads

- mappings and sequences, made by the indentation or with `{ }` and `[ ]`
- texts without quotes, in `'single'` or `"double"` quotes, and block texts with `|` and `>`
- `null`, booleans, numbers and dates
- anchors, aliases and merge keys: `&name`, `*name` and `<<: *name`
- the tags `!!str`, `!!int`, `!!float`, `!!bool`, `!!null`, `!!seq` and `!!map`

## What it refuses

These are errors, never a wrong value:

- keys that start with `? `
- the other tags, such as `!Ref` or `!!binary`
- the `%TAG` directive
- tabs in the indentation

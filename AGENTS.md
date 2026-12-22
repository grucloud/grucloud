# GruCloud contributor instructions

## Formatting

Use the workspace root's pinned Prettier 2.8.8 for every JavaScript and TypeScript file you create or edit, including tests, JSX, TSX, and ESM and CommonJS modules. Package-local versions can differ.

1. From the repository root, verify that `node_modules/.bin/prettier --version` prints `2.8.8`. If needed, install the locked dependencies with `pnpm --filter . install --frozen-lockfile --ignore-scripts`.
2. After your last edit, run `pnpm -w run format <files>` with explicit root-relative paths. Include new files and leave unrelated files alone.
3. Run `pnpm -w run format:check <files>` on the same paths, then `pnpm -w run lint` and the affected tests. Repeat after any further edits.

Do not use a global formatter, a package-local formatter, or an unpinned npx download. Report any checks that could not run.

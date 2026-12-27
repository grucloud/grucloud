# GruCloud contributor instructions

## Formatting

Use the repository's own formatter, `@grucloud/js-format` (`packages/libs/js-format`), for every `.js`, `.mjs` and `.cjs` file you create or edit, including tests. It does not support JSX, TypeScript, JSON or Markdown: keep the existing layout of those files.

1. If `riocuru` is not installed at the repository root, run `pnpm --filter . install --frozen-lockfile --ignore-scripts`.
2. After your last edit, run `pnpm -w run format <files>`, not `bin.js` directly: the script sets the options. Use explicit root-relative paths, include new files and leave unrelated files alone. Never format the examples.
3. Review the diff. When `js-format` cannot keep a comment, it fails and writes no file: move the comment.
4. Run `pnpm -w run format:check <files>` on the same paths. It prints the files which are not formatted, and nothing when all are. Then run `pnpm -w run lint` and the affected tests. Repeat after any further edits.

CI does not check the formatting: run the check yourself. Do not use Prettier, or the format on save of an editor, on these files. Report any checks that could not run.

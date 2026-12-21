import riocuru from "eslint-plugin-riocuru";

export default [
  { ignores: ["artifacts/", "test/artifacts/"] },
  {
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
  },
  ...riocuru.configs.recommended,
  {
    // Off until the imperative code is converted, file by file.
    rules: {
      "riocuru/no-block-arrow": "off",
      "riocuru/no-imperative-control-flow": "off",
    },
  },
  {
    files: ["**/test/**/*.js", "**/*.test.js"],
    languageOptions: {
      globals: {
        describe: "readonly",
        it: "readonly",
        before: "readonly",
        after: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
      },
    },
  },
];

import riocuru from "eslint-plugin-riocuru";

export default [
  { ignores: ["template/", "artifacts/", "test/artifacts/", "build/"] },
  {
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
  },
  ...riocuru.configs.recommended,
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

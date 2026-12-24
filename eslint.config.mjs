import riocuru from "eslint-plugin-riocuru";

// The riocuru rules apply to the packages that depend on riocuru.
const riocuruPackages = [
  "packages/core",
  "packages/libs/change-case",
  "packages/libs/cidr",
  "packages/libs/cli-table",
  "packages/libs/commander",
  "packages/libs/deep-object-diff",
  "packages/libs/diff",
  "packages/libs/docker-client",
  "packages/libs/graph",
  "packages/libs/http-client",
  "packages/libs/jose",
  "packages/libs/js-format",
  "packages/libs/mime-types",
  "packages/libs/pluralize",
  "packages/libs/prompts",
  "packages/libs/spinnies",
  "packages/libs/winston",
  "packages/libs/yaml",
  "packages/providers/aws",
  "packages/providers/azure",
  "packages/providers/google",
  "packages/providers/k8s",
  "packages/providers/mock",
  "packages/tools/gc-aws-nuke",
  "packages/tools/gc_ci_runner",
  "packages/tools/k8sManifest2Code",
  "packages/tools/mockServer",
  "packages/tools/test-runner",
];

export default [
  {
    ignores: [
      "**/node_modules/",
      "**/mochawesome-report/",
      "packages/core/template/",
      "packages/core/build/",
      "packages/{core,providers/mock}/artifacts/",
      "packages/{core,providers/mock}/test/artifacts/",
      "packages/tools/k8sManifest2Code/test/web-ui-dashboard-resources.js",
    ],
  },
  ...riocuru.configs.recommended.map((config) => ({
    ...config,
    files: riocuruPackages.map((dir) => `${dir}/**/*.js`),
  })),
  {
    files: ["packages/**/test/**/*.js", "packages/**/*.test.js"],
    ignores: ["packages/core/**", "packages/providers/mock/**"],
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

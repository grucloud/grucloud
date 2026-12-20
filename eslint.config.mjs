import riocuru from "eslint-plugin-riocuru";

// The riocuru rules apply to the packages that depend on riocuru.
const riocuruPackages = [
  "packages/core",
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
    ],
  },
  ...riocuru.configs.recommended.map((config) => ({
    ...config,
    files: riocuruPackages.map((dir) => `${dir}/**/*.js`),
  })),
];

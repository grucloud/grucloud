const path = require("path");

exports.createResources = () => [
  {
    type: "Bucket",
    group: "storage",
    properties: ({}) => ({
      name: "grucloud-test",
    }),
  },
  {
    type: "Object",
    group: "storage",
    properties: ({}) => ({
      name: "myfile",
      path: "/",
      contentType: "text/json",
      source: path.join(process.cwd(), "package.json"),
    }),
    dependencies: () => ({
      bucket: "grucloud-test",
    }),
  },
];

exports.createResources = () => [
  {
    type: "Function",
    group: "Lambda",
    properties: ({}) => ({
      Configuration: {
        FunctionName: "lambda-hello-world",
        Handler: "helloworld.handler",
        Runtime: "nodejs24.x",
      },
      Tags: { mykey1: "value" },
    }),
    dependencies: () => ({
      layers: ["lambda-layer"],
      role: "lambda-role",
    }),
  },
];

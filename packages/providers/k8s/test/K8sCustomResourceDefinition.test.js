import { describe, it } from "node:test";
import { applyAndDestroy } from "./applyAndDestroy.js";

const group = "test.grucloud.com";

const createResources = () => [
  {
    type: "CustomResourceDefinition",
    properties: () => ({
      apiVersion: "apiextensions.k8s.io/v1",
      metadata: { name: `widgets.${group}` },
      spec: {
        group,
        scope: "Namespaced",
        names: {
          kind: "Widget",
          listKind: "WidgetList",
          plural: "widgets",
          singular: "widget",
        },
        versions: [
          {
            name: "v1",
            served: true,
            storage: true,
            schema: {
              openAPIV3Schema: {
                type: "object",
                properties: {
                  spec: {
                    type: "object",
                    properties: { size: { type: "integer" } },
                  },
                },
              },
            },
          },
        ],
      },
    }),
  },
];

describe("K8sCustomResourceDefinition", function () {
  it("k8s crd apply and destroy", () => applyAndDestroy(createResources));
});

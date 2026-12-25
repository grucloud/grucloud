import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

import { AwsProvider } from "@grucloud/provider-aws";
import { K8sProvider } from "@grucloud/provider-k8s";

const podPolicy = require("./pod-policy.json");

const policyName = "PodPolicy";
const roleName = "role-pod";

const createResourcesAws = () => [
  {
    type: "Policy",
    group: "IAM",
    properties: () => ({
      PolicyName: policyName,
      PolicyDocument: podPolicy,
      Description: "Pod Policy",
    }),
  },

  {
    type: "Role",
    group: "IAM",
    properties: () => ({
      RoleName: roleName,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: {
              Service: "ec2.amazonaws.com",
            },
            Action: "sts:AssumeRole",
          },
        ],
      },
    }),
    dependencies: () => ({ policies: [policyName] }),
  },
];

const createResourcesK8s = ({ provider }) => [
  {
    type: "Namespace",
    properties: () => ({
      metadata: { name: provider.config.namespaceName },
    }),
  },

  {
    type: "ServiceAccount",
    // The role is created by the AWS provider.
    dependencies: () => ({ role: { name: roleName, provider: "aws" } }),
    properties: ({ dependencies }) => ({
      metadata: {
        name: "service-account-aws",
        namespace: provider.config.namespaceName,
        annotations: {
          "eks.amazonaws.com/role-arn":
            dependencies?.role?.live?.Arn ?? "<< role Arn not available yet >>",
        },
      },
    }),
  },
];

export const createStack = async ({ createProvider }) => {
  const aws = await createProvider(AwsProvider, {
    createResources: createResourcesAws,
    config: require("./configAws"),
  });

  const k8s = await createProvider(K8sProvider, {
    createResources: createResourcesK8s,
    config: require("./configK8s"),
    dependencies: { aws },
  });

  return { stacks: [{ provider: aws }, { provider: k8s }] };
};

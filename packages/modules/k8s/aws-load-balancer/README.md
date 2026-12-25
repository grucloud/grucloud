# GruCloud Module for the AWS Load Balancer Controller on Kubernetes

Integrate the [Aws Load Balancer Controller](https://kubernetes-sigs.github.io/aws-load-balancer-controller/latest/) with GruCloud.

## How to use this module

See a simple [example](example/README.md).

## Dependecencies

This module depends on the [cert-manager](https://www.npmjs.com/package/@grucloud/module-k8s-cert-manager) which install Custom Resource Definition, aka CRD

## Update manifest version

Eventually edit the manifest version in the _package.json_ at the field **.scripts.download-manifest**.

Download the manifest file locally

```
npm run download-manifest
```

## Code Generation

The load balancer controler manifest is transformed into javascript code using the **k8s-manifest2code** tool:

```
npm run gen-code
```

This commands creates the **resource.js** file containing all the resources.

## Post Edit: Cluster name

Modify the generated **resource.js** in 2 places:

- Specify the cluster name for the _LoadBalancerController Deployment_
- Add the AWS Load Balancer Role as a dependencies of _LoadBalancerController ServiceAccount_. This will link the k8s Serive Account to the Load Balancer AWS IAM Role.

```js
exports.createResources = ({ provider, resources }) => {
  const clusterName = provider.dependencies.aws.config.EKS.cluster.name;

  return [
    {
      type: "ServiceAccount",
      dependencies: () => ({
        role: { name: resources.lbc.roleLoadBalancer.name, provider: "aws" },
      }),
      properties: ({ dependencies }) => ({
        metadata: {
          annotations: {
            "eks.amazonaws.com/role-arn": dependencies?.role?.live?.Arn,
          },
          // ...
        },
      }),
    },
    {
      type: "Deployment",
      // in the arguments of the container: `--cluster-name=${clusterName}`
    },
    // ...
  ];
};
```

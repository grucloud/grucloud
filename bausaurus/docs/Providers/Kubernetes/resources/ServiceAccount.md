---
id: ServiceAccount
title: Service Account
---

Provides a [Kubernetes Service Account](https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/)

## Examples

### Create a Service Account

```js
exports.createResources = () => [
  {
    type: "ServiceAccount",
    properties: ({ dependencies }) => ({
      metadata: {
        name: "aws-load-balancer-controller",
        annotations: {
          "eks.amazonaws.com/role-arn": dependencies?.role?.live?.Arn,
        },
        labels: {
          "app.kubernetes.io/component": "controller",
          "app.kubernetes.io/name": "aws-load-balancer-controller",
        },
        namespace: "kube-system",
      },
    }),
    dependencies: () => ({
      role: { name: "role-load-balancer", provider: "aws" },
    }),
  },
];
```

## Listing

The following command lists the **ServiceAccount** type:

```sh
gc list --types ServiceAccount
```

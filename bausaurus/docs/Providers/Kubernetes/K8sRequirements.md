---
id: K8sRequirements
title: Requirements
---

Ensure that you have the K8s tools installed: **kubectl**

```sh
kubectl version
```

A cluster is also needed. To run one locally, use one of:

- [kind](https://kind.sigs.k8s.io/), which runs in Docker: see [Kind on macOS](./K8sKindOnMac.md).
- [minikube](https://minikube.sigs.k8s.io/docs/start/), which has add-ons such as the ingress and the dashboard.

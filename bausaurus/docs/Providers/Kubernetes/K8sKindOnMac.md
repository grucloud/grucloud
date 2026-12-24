---
id: K8sKindOnMac
title: Kind on macOS
---

[kind](https://kind.sigs.k8s.io/) runs a Kubernetes cluster inside Docker containers. It is a quick way to try the Kubernetes examples on a Mac, without a cloud account.

Containers need Linux, so on macOS Docker runs in a small virtual machine. This page uses [colima](https://github.com/abiosoft/colima) for that. If Docker Desktop is already running, skip colima.

## Install

```sh
brew install colima docker kind kubectl
```

## Start the cluster

```sh
colima start --cpu 2 --memory 2
kind create cluster --name grucloud --wait 90s
```

2 GB of memory is enough for the small examples: the cluster itself uses less than 1 GB. For larger ones, raise it with `colima stop`, then `colima start --memory 4`.

In a clone of the [grucloud repository](https://github.com/grucloud/grucloud), the _k8s_ provider has a command which does both, and restarts the cluster if it is stopped:

```sh
cd packages/providers/k8s
npm run kind:start
```

kind adds the cluster to `~/.kube/config` and selects it. GruCloud uses the selected cluster, so check it before deploying:

```sh
kubectl config current-context
```

```txt
kind-grucloud
```

> If you use other clusters, switch back to them later with `kubectl config use-context <name>`.

## Deploy an example

From the root of the repository:

```sh
cd examples/k8s/tuto1
gc apply
gc list
gc destroy
```

After `gc apply`, `gc plan` should report that everything is up to date.

## Stop and restart

Stopping colima frees its memory. The cluster is kept:

```sh
colima stop
```

Start both again, with the same settings, from `packages/providers/k8s`:

```sh
npm run kind:start
```

`npm run kind:stop` stops only the cluster, for when colima runs other containers.

## Clean up

```sh
kind delete cluster --name grucloud
colima stop
```

`colima delete` also removes the virtual machine, with all its images and containers.

## Troubleshooting

**The connection to the server was refused**: colima is stopped, or the cluster is still starting. Run `npm run kind:start`, which waits until it is ready.

**A pod stays in `ErrImagePull` or `ImagePullBackOff`**: see the reason with `kubectl describe pod <name>`. On Apple silicon, `no match for platform in manifest` means that the image has no `arm64` version: use another image.

**A pod cannot find an image built with `docker build`**: the cluster does not see the images of Docker. Load the image into it:

```sh
kind load docker-image my-image:my-tag --name grucloud
```

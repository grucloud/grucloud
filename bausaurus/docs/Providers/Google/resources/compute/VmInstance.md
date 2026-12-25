---
id: VmInstance
title: VM Instance
---

Provides a Virtual Machine instance.

## Examples

### Simple VM

```js
exports.createResources = () => [
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "web-server",
      diskSizeGb: "20",
      machineType: "e2-micro",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
      metadata: {
        items: [
          {
            key: "enable-oslogin",
            value: "True",
          },
        ],
      },
    }),
  },
];
```

To list the available source image:

```sh
gcloud compute images list
```

### Attach a public IP address

```js
exports.createResources = () => [
  {
    type: "Address",
    group: "compute",
    properties: () => ({ name: "ip-webserver" }),
  },
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "webserver",
      diskSizeGb: "20",
      machineType: "e2-micro",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
      metadata: {
        items: [
          {
            key: "enable-oslogin",
            value: "True",
          },
        ],
      },
    }),
    dependencies: () => ({ ip: "ip-webserver" }),
  },
];
```

### Attach a service account

```js
exports.createResources = () => [
  {
    type: "ServiceAccount",
    group: "iam",
    properties: () => ({
      accountId: "sa-dev",
      serviceAccount: {
        displayName: "SA dev",
      },
    }),
  },
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "webserver",
      diskSizeGb: "20",
      machineType: "e2-micro",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
      metadata: {
        items: [
          {
            key: "enable-oslogin",
            value: "True",
          },
        ],
      },
    }),
    dependencies: () => ({ serviceAccount: "sa-dev" }),
  },
];
```

### Authenticate with a local SSH key pair

```js
const publicKey = fs.readFileSync(
  path.resolve(process.env.HOME, ".ssh/id_rsa.pub")
);

exports.createResources = () => [
  {
    type: "Address",
    group: "compute",
    properties: () => ({ name: "ip-webserver-ssh-keys" }),
  },
  {
    type: "Firewall",
    group: "compute",
    properties: () => ({
      name: "firewall-22",
      allowed: [
        {
          IPProtocol: "tcp",
          ports: ["22"],
        },
      ],
    }),
  },
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "webserver-ssh-keys",
      diskSizeGb: "20",
      machineType: "e2-micro",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
      metadata: {
        items: [
          {
            key: "ssh-keys",
            value: `ubuntu:${publicKey}`,
          },
        ],
      },
    }),
    dependencies: () => ({ ip: "ip-webserver-ssh-keys" }),
  },
];
```

### Authenticate with oslogin

```js
exports.createResources = () => [
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "webserver",
      diskSizeGb: "20",
      machineType: "e2-micro",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
      metadata: {
        items: [
          {
            key: "enable-oslogin",
            value: "True",
          },
        ],
      },
    }),
  },
];
```

### VM Intance into a specific network

```js
exports.createResources = () => [
  {
    type: "Network",
    group: "compute",
    properties: () => ({ name: "vpc", autoCreateSubnetworks: false }),
  },
  {
    type: "Subnetwork",
    group: "compute",
    properties: () => ({ name: "subnetwork", ipCidrRange: "10.164.0.0/20" }),
    dependencies: () => ({ network: "vpc" }),
  },
  {
    type: "Instance",
    group: "compute",
    properties: () => ({
      name: "my-server",
      sourceImage:
        "projects/ubuntu-os-cloud/global/images/family/ubuntu-2004-lts",
    }),
    dependencies: () => ({ subNetwork: "subnetwork" }),
  },
];
```

## Examples Code

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm)
- [VM with SSH keys in metadata](https://github.com/grucloud/grucloud/blob/main/examples/google/vm-ssh-keys)
- [full example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network)

## Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/instances/insert#request-body)

## Dependencies

- [Address](./Address.md)
- [Service Account](../iam/ServiceAccount.md)
- [SubNetwork](./SubNetwork.md)
- [Disk](./Disk.md)

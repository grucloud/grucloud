---
id: SubNetwork
title: SubNetwork
---

Manages a [SubNetwork](https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks)

```js
exports.createResources = () => [
  {
    type: "Subnetwork",
    group: "compute",
    properties: () => ({
      name: "subnetwork-dev",
      ipCidrRange: "10.164.0.0/20",
    }),
    dependencies: () => ({ network: "vnet" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks/insert)

### Dependencies

- [Network](./Network.md)

### Used By

- [VmInstance](./VmInstance.md)

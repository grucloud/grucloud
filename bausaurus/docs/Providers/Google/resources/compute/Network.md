---
id: Network
title: Network
---

Manages a [Virtual Private Clould Network](https://cloud.google.com/vpc/docs/vpc)

```js
exports.createResources = () => [
  {
    type: "Network",
    group: "compute",
    properties: () => ({ name: "network" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert)

### Used By

- [Vm Instance](./VmInstance.md)

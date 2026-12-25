---
id: Address
title: Address
---

Provides a public Ip address:

```js
exports.createResources = () => [
  {
    type: "Address",
    group: "compute",
    properties: () => ({ name: "ip-webserver" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/vm/)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/addresses/insert#request-body)

### Used By

- [Vm Instance](./VmInstance.md)

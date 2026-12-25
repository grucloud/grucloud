---
id: Disk
title: Disk
---

Manages a [Peristent Disk](https://cloud.google.com/compute/docs/disks#pdspecs)

Create a disk and attach it to a virtual machine:

```js
exports.createResources = () => [
  {
    type: "Disk",
    group: "compute",
    properties: () => ({
      name: "my-disk",
      sizeGb: "50",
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
    dependencies: () => ({ disks: ["my-disk"] }),
  },
];
```

### Examples

- [create and attach a disk to an instance](https://github.com/grucloud/grucloud/blob/main/examples/google/vm)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/disks/insert)

### Used By

- [VmInstance](./VmInstance.md)

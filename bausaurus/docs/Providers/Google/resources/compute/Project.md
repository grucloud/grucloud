---
id: Project
title: Project
---

Manages a [Project](https://cloud.google.com/resource-manager/reference/rest/v1/projects)

```js
exports.createResources = () => [
  {
    type: "Project",
    group: "compute",
    properties: () => ({ name: "myproject" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google)

### Properties

- [all properties](https://cloud.google.com/resource-manager/reference/rest/v1/projects/create)

### Used By

- [Vm Instance](./VmInstance.md)

### Gcloud CLI

```
gcloud organizations list

gcloud projects list
```

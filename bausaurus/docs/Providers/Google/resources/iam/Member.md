---
id: Member
title: Member
---

Provides a IAM Member for a project.

```js
exports.createResources = () => [
  {
    type: "ServiceAccount",
    group: "iam",
    properties: () => ({
      accountId: "sa-dev",
      displayName: "SA dev",
    }),
  },
  {
    type: "ProjectIamMember",
    properties: () => ({
      metadata: { name: "iam-member" },
      roles: ["roles/storage.objectViewer", "roles/logging.logWriter"],
    }),
    dependencies: () => ({ serviceAccount: "sa-dev" }),
  },
];
```

### Examples

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/iam)

### Properties

- [all properties](https://cloud.google.com/compute/docs/reference/rest/v1/addresses/insert#request-body)

### Used By

- [ServiceAccount](./ServiceAccount.md)

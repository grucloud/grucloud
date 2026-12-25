---
id: Binding
title: Binding
---

Provides a IAM Binding for a project.

## Examples

### Bind a user to a role

```js
exports.createResources = () => [
  {
    type: "Binding",
    group: "iam",
    properties: () => ({
      role: "roles/editor",
      members: ["user:jane@example.com"],
    }),
  },
];
```

### Bind a service account to a role

```js
exports.createResources = () => [
  {
    type: "ServiceAccount",
    group: "iam",
    properties: () => ({
      accountId: "sa",
    }),
  },
  {
    type: "Binding",
    group: "iam",
    properties: () => ({ role: "roles/editor" }),
    dependencies: () => ({ serviceAccounts: ["sa"] }),
  },
];
```

### Example Code

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/iam/iam-binding)

### Used By

- [ServiceAccount](./ServiceAccount.md)

---
id: Bucket
title: Bucket
---

Provides a [bucket storage](https://console.cloud.google.com/storage/browser/) for a project.

## Examples

### Simple Bucket

```js
exports.createResources = () => [
  {
    type: "Bucket",
    group: "storage",
    properties: () => ({
      name: "myuniquebucketname",
      storageClass: "STANDARD",
    }),
  },
];
```

### Static Website Bucket

```js
exports.createResources = () => [
  {
    type: "Bucket",
    group: "storage",
    properties: () => ({
      name: "demo.yourwebsite.com",
      iamConfiguration: {
        uniformBucketLevelAccess: {
          enabled: true,
        },
      },
      iam: {
        bindings: [
          {
            role: "roles/storage.objectViewer",
            members: ["allUsers"],
          },
        ],
      },
      website: { mainPageSuffix: "index.html", notFoundPage: "404.html" },
    }),
  },
];
```

## Example Code

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/storage/simple)
- [https static website](https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https)

## Properties

See [Bucket create properties](https://cloud.google.com/storage/docs/json_api/v1/buckets/insert#request-body)

## Used By

- [GcpObject](./Object.md)

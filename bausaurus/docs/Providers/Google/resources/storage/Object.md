---
id: Object
title: Object
---

Provides an Object storage.

## Examples

### Simple Object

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
  {
    type: "Object",
    group: "storage",
    properties: () => ({
      name: "myname",
      path: "/",
      contentType: "text/plain",
      source: path.join(process.cwd(), "testFile.txt"),
    }),
    dependencies: () => ({ bucket: "myuniquebucketname" }),
  },
];
```

### Properties

See [Object create properties](https://cloud.google.com/storage/docs/json_api/v1/objects/insert#request-body)

### Example Code

- [basic example](https://github.com/grucloud/grucloud/blob/main/examples/google/storage/simple)

## Depends On

- [GcpBucket](./Bucket.md)

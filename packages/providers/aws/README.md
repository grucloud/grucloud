# Grucloud AWS provider

The package implements the [GruCloud AWS provider](https://www.npmjs.com/package/@grucloud/provider-aws)

Visit the [Aws Requirements](https://grucloud.com/docs/aws/AwsRequirements) to prepare for the [AWS Getting Started Guide](https://grucloud.com/docs/aws/AwsGettingStarted)

### Resources

The list of AWS resources implemented can be found [here](https://grucloud.com/docs/aws/ResourcesList)

### Examples

Explore the numerous AWS examples [here](https://github.com/grucloud/grucloud/tree/main/examples/aws)

### Read-only fields

The `readOnlyFields.json` of a service, such as [the one of EFS](./EFS/readOnlyFields.json), lists the fields that AWS gives and does not accept, such as the status of a resource. They are left out of the comparison and of the generated code, together with the `omitProperties` of the resource. Only DynamoDB and EFS have one. This command downloads their [schemas](https://github.com/aws/api-models-aws) from AWS, and writes the files:

```sh
pnpm run read-only-fields
```

Read the changes before committing them. When a resource needs one of these fields, in its name for instance, add it to its `keepProperties`. Keep in `omitProperties` what the schemas do not tell: the ids which come from a dependency, for instance.

### Size

This provider uses [`@grucloud/aws-client-*`](https://github.com/grucloud/aws-client) instead of `@aws-sdk/*`:

| Component | Size |
|---|---|
| All 162 `@grucloud/aws-client-*` + core + credential/config/HTTP packages | **14 MB** |
| Equivalent `@aws-sdk/*` + `@smithy/*` packages | **387 MB** |
| `@grucloud/provider-aws` source | **13 MB** |
| **Total AWS provider + all 162 clients** | **~27 MB** *(down from ~400 MB — 96.4% smaller client footprint)* |

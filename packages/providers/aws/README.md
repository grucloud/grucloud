# Grucloud AWS provider

The package implements the [GruCloud AWS provider](https://www.npmjs.com/package/@grucloud/provider-aws)

Visit the [Aws Requirements](https://grucloud.com/docs/aws/AwsRequirements) to prepare for the [AWS Getting Started Guide](https://grucloud.com/docs/aws/AwsGettingStarted)

### Resources

The list of AWS resources implemented can be found [here](https://grucloud.com/docs/aws/ResourcesList)

### Examples

Explore the numerous AWS examples [here](https://github.com/grucloud/grucloud/tree/main/examples/aws)

### Size

This provider uses [`@grucloud/aws-client-*`](https://github.com/grucloud/aws-client) instead of `@aws-sdk/*`:

| Component | Size |
|---|---|
| All 162 `@grucloud/aws-client-*` + core + credential/config/HTTP packages | **14 MB** |
| Equivalent `@aws-sdk/*` + `@smithy/*` packages | **387 MB** |
| `@grucloud/provider-aws` source | **13 MB** |
| **Total AWS provider + all 162 clients** | **~27 MB** *(down from ~400 MB — 96.4% smaller client footprint)* |

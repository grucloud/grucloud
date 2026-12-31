# Grucloud AWS provider

The package implements the [GruCloud AWS provider](https://www.npmjs.com/package/@grucloud/provider-aws)

Visit the [Aws Requirements](https://grucloud.com/docs/aws/AwsRequirements) to prepare for the [AWS Getting Started Guide](https://grucloud.com/docs/aws/AwsGettingStarted)

### Resources

The list of AWS resources implemented can be found [here](https://grucloud.com/docs/aws/ResourcesList)

### Examples

Explore the numerous AWS examples [here](https://github.com/grucloud/grucloud/tree/main/examples/aws)

### Read-only fields

The `readOnlyFields.json` of a service, such as [the one of EFS](./EFS/readOnlyFields.json), lists the fields that AWS gives and does not accept, such as the status of a resource. They are left out of the comparison and of the generated code, together with the `omitProperties` of the resource. This command downloads the [schemas](https://github.com/aws/api-models-aws) of the services which have this file, and updates it:

```sh
pnpm run read-only-fields
```

A field is only in this file when nothing like it can be sent to AWS. The tags, and the fields that the create or update operation accepts in another structure or under a similar name, are not: AWS gives the `ACLName` of a MemoryDB ACL as `Name`, for instance. Add them to `omitProperties` by hand when they are read-only.

Read the changes before committing them. When a resource needs one of these fields, add it to its `keepProperties`: the ones used in its name, and the ones which another operation changes, such as the retention period of a Kinesis stream. Keep in `omitProperties` what the schemas do not tell: the ids which come from a dependency, for instance, and the secrets, which must not depend on the schema.

To add a service, create its `readOnlyFields.json` with the path of its schema, `{ "model": "efs/service/2015-02-01/efs-2015-02-01.json" }` for EFS, call `withReadOnlyFields(import.meta.dirname)` in its `Spec.js`, and run the command.

### Names in the schemas

This command downloads the schemas of all the services, and compares them with the `getParam`, `getField` and `ignoreErrorCodes` of the resources, and with the names of the tokens in [paging.js](./paging.js). A resource whose tokens have other names has its own `paging`. It needs the network, and no AWS account:

```sh
pnpm run test:schemas
```

It also changes the tags of each resource which has a `tagger`, with fake values, and compares what it sends to add and to remove them with the schema. This finds a wrong name, a list of keys where the service wants tags (see `toUnTags` in [AwsTagger.js](./AwsTagger.js)), and a `tagsKey` which is not the name of the tags in the resource. It does not check the resources which create their own client, such as the S3 buckets, how the tags are read, nor whether the service really changes them.

It does not check the errors of EC2, which its schema does not list, nor the ones of the services whose errors also have a code, such as Lightsail.

### Tags which cannot be changed

GruCloud sets the tags of these resources when it creates them, or not at all, and does not change them afterwards:

- `SSM::Activation`: AWS does not allow it.
- `CloudFormation::Stack`, `CloudFormation::StackSet` and `ServiceCatalog::ProvisionedProduct`: AWS needs a complete update of the resource.
- `S3Control::StorageLensConfiguration` and `ElastiCache::GlobalReplicationGroup`: not supported yet.

### Changes which are not detected

AWS does not give these properties back: GruCloud sends them when it creates or updates the resource, but `gc plan` does not see that they changed.

- `Config::ConformancePack`: `TemplateS3Uri`. A change of `TemplateBody` is detected.
- `Config::OrganizationConformancePack`: `TemplateBody` and `TemplateS3Uri`.

`gc plan` also ignores a change of `AwsOrg` on `S3Control::StorageLensConfiguration`, and `gc gencode` does not write it. An update keeps the organization of the dashboard.

### Size

This provider uses [`@grucloud/aws-client-*`](https://github.com/grucloud/aws-client) instead of `@aws-sdk/*`:

| Component | Size |
|---|---|
| All 162 `@grucloud/aws-client-*` + core + credential/config/HTTP packages | **14 MB** |
| Equivalent `@aws-sdk/*` + `@smithy/*` packages | **387 MB** |
| `@grucloud/provider-aws` source | **13 MB** |
| **Total AWS provider + all 162 clients** | **~27 MB** *(down from ~400 MB — 96.4% smaller client footprint)* |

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

### Prices

`gc plan` displays what the resources to deploy cost per month, and `gc price` what all the resources cost, without any request nor AWS account. The prices are the on-demand ones in a file of each service, such as [EC2Prices.json](./EC2/EC2Prices.json), so the plan sends no other request for them. This command updates them from the [public price lists of AWS](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/using-the-aws-price-list-bulk-api.html), without an AWS account:

```sh
pnpm run prices
pnpm run prices KMS RDS eu-west-1
```

The first one is for all the services in us-east-1, the only region in the files for now. It downloads 300 MB for EC2, which takes several minutes. The second one is for these services and regions, and keeps the other regions.

- Priced: `EC2::Instance` as a shared Linux one, so a Windows one costs more than displayed, `EC2::Volume`, `EC2::NatGateway`, `EC2::ElasticIpAddress`, `EC2::VpcEndpoint` and the endpoints of OpenSearch and Redshift, `EC2::TransitGatewayVpcAttachment`, `EC2::TransitGatewayPeeringAttachment`, `EC2::VpnConnection` with its attachment to a transit gateway, `EC2::ClientVpnTargetNetwork`, `EC2::VerifiedAccessEndpoint`, `EC2::TrafficMirrorSession`, `EC2::NetworkInsightsAnalysis`, `EC2::IpamPoolCidr` for the public addresses of AWS, `NetworkManager::CoreNetwork` for each of its regions, `NetworkManager::VpcAttachment`, `NetworkManager::SiteToSiteVpnAttachment`, `VpcLattice::Service`, `WAFv2::WebACL`, `WAFv2::WebACLCloudFront` and `WAFv2::RuleGroup` with their rules, `FMS::Policy`, `NetworkFirewall::Firewall` in each of its subnets, `Route53Resolver::Endpoint` for each of its addresses, `Route53Resolver::FirewallDomainList`, `GlobalAccelerator::Accelerator`, `GlobalAccelerator::CustomRoutingAccelerator`, `ACMPCA::CertificateAuthority`, `CloudWatch::MetricAlarm` for each of its metrics, `CloudWatch::CompositeAlarm`, `CloudWatch::Dashboard`, `Synthetics::Canary` for its runs, `InternetMonitor::Monitor` for its resources, `Route53::HostedZone`, `Route53::HealthCheck`, `Route53::TrafficPolicyInstance`, `ServiceDiscovery::Instance` and the hosted zone of the DNS namespaces, `ElasticLoadBalancingV2::LoadBalancer`, `APIGateway::Stage` for its cache, `RDS::DBInstance` and `RDS::DBCluster` with the ones of Neptune, `RDS::DBProxy`, `DocDB::DBInstance`, `DocDBElastic::Cluster`, `ElastiCache::CacheCluster`, `ElastiCache::ReplicationGroup`, `MemoryDB::Cluster`, `DAX::Cluster`, `DynamoDB::Table` for the provisioned capacity of the table and its indexes, `Kinesis::Stream`, `Kinesis::StreamConsumer` for each shard of its stream, `SageMaker::Endpoint`, `SageMaker::NotebookInstance`, `SageMaker::App`, `SageMaker::Space`, `SageMaker::FeatureGroup`, `EFS::FileSystem` for its provisioned throughput, `Firehose::DeliveryStream` for its delivery into a VPC, `OSIS::Pipeline` for its `MinUnits`, `Glue::DevEndpoint`, `MQ::Broker`, `MSK::ClusterV2`, `Kendra::Index`, `Kendra::DataSource`, `CloudHSMV2::Hsm`, `Redshift::Cluster`, `Route53RecoveryControlConfig::Cluster`, `Route53RecoveryReadiness::ReadinessCheck`, `DirectConnect::Connection`, `DirectConnect::Lag` for the connections that it creates, `DirectConnect::VirtualInterface` for SiteLink, `WorkSpaces::Workspace`, `QuickSight::User` in the Enterprise edition, `Lightsail::Instance`, `Lightsail::Database`, `Lightsail::ContainerService`, `Lightsail::Bucket`, `Lightsail::Disk`, `Lightsail::LoadBalancer`, `AppStream::Fleet`, `AppStream::ImageBuilder`, `MediaConnect::Flow`, `MediaConvert::Queue` for its reserved slots, `StorageGateway::Gateway` for the files of FSx, `MWAA::Environment`, `OpenSearch::Domain` with its nodes and volumes, `OpenSearchServerless::Collection`, `DMS::ReplicationInstance`, `DirectoryService::Directory` with its 2 domain controllers, `DirectoryService::SharedDirectory`, `SSM::Parameter` when it is an advanced one, `SSMIncidents::ResponsePlan`, `SESV2::DedicatedIp`, `SESV2::DedicatedIpPool` when AWS manages it, `ResilienceHub::App`, `CodePipeline::Pipeline` when it is a V1 one, `Keyspaces::Table` for its provisioned capacity, `EMR::Cluster` with its instances and volumes, `AutoScaling::AutoScalingGroup` for the instances and the volumes of its `DesiredCapacity`, `ECS::Service`, `ECS::TaskSet` and `ECS::Task` on Fargate, `AppRunner::Service`, `EKS::Cluster`, `EKS::NodeGroup` for the instances and the volumes of its `desiredSize`, `FSx::FileSystem`, `FSx::FileCache`, `Transfer::Server` for each of its protocols, `SecretsManager::Secret`, `KMS::Key` and `KMS::ReplicaKey`.
- An Aurora or Neptune serverless instance is priced at the minimum capacity of its cluster, so an Aurora one displays $0.00 when it can pause, and costs more when it is used. `RDS::DBProxy` is priced at its minimum charge, 2 vCPUs, which is too low for bigger or serverless databases.
- An `OpenSearchServerless::Collection` is priced at its minimum, 2 OCUs, or 1 without `standbyReplicas`. The collections with the same encryption key share them, so several ones cost less than displayed. The price of a collection in a collection group is unknown, as the group sets its capacity.
- `DataSync::Task` is free without an enabled schedule, as AWS only bills the data that it copies and its executions. The price of a scheduled one is unknown.
- `RedshiftServerless::Workgroup` and `RedshiftServerless::Namespace` are free when no query runs, whatever `baseCapacity` is: AWS only bills the queries, for 1 minute at least, and what is stored. The price of a snapshot is unknown, as it depends on its size.
- The data sources of a GenAI Kendra index share a monthly fee, which AWS bills in full as soon as there is one. Each one displays it, so several ones cost less than displayed. In the other editions, they are free without a schedule, as AWS only bills their synchronizations, and the price of a scheduled one is unknown.
- A `WorkSpaces::Workspace` without `OperatingSystemName` is priced as a Windows one, with the volumes of the public bundles when it does not tell its own. An `AUTO_STOP` one displays its monthly fee, without the hours when it is used. The software of its bundle, such as Office, is not included. A `SimpleAD` directory is free as long as it has WorkSpaces, but displays its price.
- An `EKS::NodeGroup` is priced with the first of its `instanceTypes`, or the one of its launch template. Its volume is supposed to be gp2, as AWS does not tell it, unless the launch template does. The price of Spot and Windows nodes is unknown, as well as the one of an `AutoScaling::AutoScalingGroup` with Spot or dedicated instances, or a `MixedInstancesPolicy`.
- An `ElastiCache::ReplicationGroup` with several shards needs `ReplicasPerNodeGroup`, otherwise its price is unknown. A secondary group is priced with the `CacheNodeType` of its `GlobalReplicationGroup`.
- A `MemoryDB::Cluster` has 1 replica per shard without `NumReplicasPerShard`, as AWS does, and is priced as a Redis one without `Engine`.
- A `SageMaker::Endpoint` is priced with the initial instances of its `EndpointConfig`, and is free when it is serverless without provisioned concurrency. The price of an `App` whose user profile or domain gives the instance type is unknown, as well as the one of a `MonitoringSchedule`. A Canvas app displays the price of a session which never ends.
- An `ECS::Service` is priced for the `desiredCount` of its tasks, and an `ECS::Task` as if it never ended. They are free on EC2, as AWS bills the instances, and the price of Fargate Spot is unknown. An `AppRunner::Service` displays the memory of its provisioned instances, as AWS only bills the vCPUs when there are requests.
- A `DynamoDB::Table` with `PAY_PER_REQUEST` is free, as AWS only bills its requests and its storage.
- A VPC endpoint is priced for each of its subnets, except the ones of S3 and DynamoDB of the type `Gateway`, which are free. A `TransitGatewayPeeringAttachment` is priced twice when both gateways have the same owner, as AWS bills each side.
- A NAT gateway in the same path as a `NetworkFirewall::Firewall` displays its price, but AWS does not bill it.
- The price of a `Route53Resolver::FirewallRule` with `DnsThreatProtection` is unknown: AWS bills it for each VPC that its group is associated with.
- The price of a `CloudWatch::MetricStream`, of an alarm on a Metrics Insights query, and of a canary with a cron expression is unknown.
- WAF has its prices of January 2027. From February 1, 2027, AWS no longer bills the web ACLs nor the rules, but $0.01 per hour for each resource that they protect: run `pnpm run prices WAFv2` and change [WAFv2Cost.js](./WAFv2/WAFv2Cost.js) then. The managed rule groups with a monthly fee, such as Bot Control, are not included.
- A V1 `CodePipeline::Pipeline` is free for 30 days and in the months without any change, and a `ResilienceHub::App` before its first assessment, so their minimum is $0.00.
- The price of a `Glue::Crawler` or a `Glue::Trigger` with a schedule is unknown.
- An `AppStream::Fleet` is priced as a Windows one, without the fees of its users. An `ON_DEMAND` one displays its stopped instances, and costs more when it is used.
- A `MediaConnect::Flow` and a `Synthetics::Canary` display what they cost once they are started. The price of the channels, the inputs and the multiplexes of MediaLive is unknown.
- The price of an `EC2::Ipam` is unknown in the advanced tier, the default one, as AWS bills the addresses which are used. So is the one of an `EC2::Fleet` and an `EC2::FlowLogs`.
- A `Route53::HealthCheck` is priced for an endpoint outside AWS, so the one of an endpoint in the same account costs less. The price of a `Route53Domains::Domain` is unknown.
- What AWS only bills when it is used is free, such as a role, a Lambda function, a bucket or an SQS queue. A workspace of Grafana is free until a user signs in, an application of EMR Serverless or of Managed Service for Apache Flink until it starts, which GruCloud does not do.
- The plan lists the other resources under "Unknown price": what bills by itself from the activity of the account, such as GuardDuty, Security Hub, Inspector, Macie, Detective, the rules of Config or the data events of CloudTrail, what depends on a size, such as a snapshot, what depends on a schedule, such as a pipeline of Image Builder, and what creates other resources, such as a `CloudFormation::Stack`, an `ElasticBeanstalk::Environment` or a `ServiceCatalog::ProvisionedProduct`.
- Not included: the traffic, the requests, the private certificates, the connections of the client VPN, the remote regions of a `VpcEndpointService`, the storage which grows such as the one of S3, EFS, DynamoDB, Kinesis, Aurora, Neptune, DocumentDB, Redshift, MWAA and ActiveMQ, the workers and the web servers that MWAA adds with the load, the instances that EMR, EKS and the Auto Scaling groups add with their scaling, the detailed monitoring of the instances, the nodes of EKS Auto Mode, the pods on Fargate, the tasks that ECS adds with its scaling, the volumes of the ECS tasks, the builds of App Runner, the concurrency scaling of Redshift, the secret of a password that RDS or Redshift manages, the one of a MACsec key, the backups of ElastiCache and MemoryDB, the data written to MemoryDB, the instances that SageMaker adds with its scaling, the volumes of its endpoints without `VolumeSizeInGB`, the file system and the RStudio server of its domains, the traffic between the regions of the global datastores of ElastiCache, the managed storage of the OR1, OM2 and warm nodes of OpenSearch, the surcharges of the I/O-Optimized clusters and of the extended support, the public address that a subnet gives to an instance, or ECS to a task, the additional IOPS and throughput except the ones of the FSx file systems, the throughput of the MSK brokers and the IOPS of the io1 and io2 databases, the FSx backups, Intelligent-Tiering storage, ONTAP capacity pool and Lustre metadata IOPS, the storage of the MSK Express brokers, the partitions of the serverless MSK clusters and the private connectivity of MSK, the free tier and the taxes.
- `gc price` also gives the minimum cost, beside the one per month, and `minimum` in the file of `--json`: what AWS bills in USD when the resources are destroyed as soon as they are created. An EC2 instance, also in an Auto Scaling group, an EMR cluster, an EKS node, a Fargate task (5 minutes on Windows), a volume or a public address is billed for 1 minute at least, a database and a development endpoint of Glue for 10 minutes, a serverless database instance, App Runner, MWAA, MQ, Redshift, the MSK brokers, the OpenSearch Serverless collections, the file caches and the Lustre and OpenZFS file systems by the second, and the others for 1 hour. A Direct Connect port costs nothing before it is active, for at most 90 days after its letter of authorization. A hosted zone costs nothing when it is deleted within 12 hours, and a whole month afterwards. A workspace is billed until the end of the month, so for a whole month at most. AWS does not tell the minimum of DMS, Kendra, CloudHSM, the Route 53 recovery controller, the Neptune instances, the MemoryDB nodes, the SageMaker instances, the EKS clusters, the firewalls, the Route 53 Resolver endpoints and the serverless MSK clusters, which is supposed to be 1 hour.
- For an EC2 instance count range, the estimate uses `MaxCount` for both compute and attached volumes.
- The plan only counts the resources to create, not the ones to update or to destroy.

To add a resource: the path of its price in the price lists of the service, such as [EC2PriceLists.js](./EC2/EC2PriceLists.js), then `cost` in its definition, with the functions of [AwsCost.js](./AwsCost.js) that the `Spec.js` gives it beside `compare`. It can also read the properties of the dependencies, as [RDSCost.js](./RDS/RDSCost.js) does. Set `minimumSeconds` when AWS bills for less than 1 hour. A service without price lists also needs `createCost(import.meta.dirname)` in the `Spec.js`, with the directories of the other services whose prices it uses, and the command above to write its prices.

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

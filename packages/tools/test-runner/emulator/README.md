# The AWS Emulator compared to AWS

What differs between the [AWS Emulator](https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html) and AWS when `gc` runs on it, and what to do about it.

To start the emulator and run the examples on it, see the [test-runner](../README.md#aws-emulator).

## In short

- A pass on the emulator is a good sign, not a proof: it is faster than AWS, and its data is different.
- A failure on the emulator is not always a bug of `gc`: look for the error in the tables below first.
- Do not commit a `resources.js` written by a run on the emulator without reading its diff: see [Before committing resources.js](#before-committing-resourcesjs).

## Where this comes from

Runs of the AWS examples on version 1.0.1392 of the emulator, on 25 and 26 December 2026. The side of AWS comes from the `resources.js` files generated on AWS, and from its documentation: the examples were not run on both sides at the same time.

The list is not complete. The first complete run was on 26 December 2026, and an example stops at its first error, which may hide others. The emulator also changes: `emulator.js update` gets its latest version.

## What the emulator does not have

These examples fail on the emulator. They are written for AWS: leave them as they are. The test-runner does not run them on the emulator: they are in `exclude`, in [config.emulator.json](../config.emulator.json).

### Operations

The emulator answers `NotImplemented`.

| Service        | Operations                                                                                                                              | Effect                                                   |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Location       | `ListMaps`, `ListPlaceIndexes`                                                                                                          | `location-simple` fails                                  |
| EC2            | `CreateSubnet` for a subnet with IPv6 only ([aws-emulator#292](https://github.com/aws/aws-emulator/issues/292))                         | `subnet-ipv6` fails                                      |
| EC2            | `DescribeVerifiedAccessGroups`                                                                                                          | none, `gc` takes the list as empty                       |
| Comprehend     | `CreateEntityRecognizer` ([aws-emulator#1119](https://github.com/aws/aws-emulator/issues/1119)) | `comprehend-simple` fails                                |
| DataSync       | `CreateLocationFsxOpenZfs`, `CreateLocationFsxWindows` ([aws-emulator#1121](https://github.com/aws/aws-emulator/issues/1121)) | `datasync-fsxopenzfs` and `datasync-fsxwindows` fail     |
| DirectConnect  | `CreateLag` ([aws-emulator#1123](https://github.com/aws/aws-emulator/issues/1123))                                                      | `direct-connect-simple` fails                            |
| Inspector2     | `DescribeOrganizationConfiguration`                                                                                                     | `inspector2-simple` fails                                |
| AuditManager   | the ones that `auditmanager-simple` uses, `ListControls` and `GetSettings` for instance                                                 | `auditmanager-simple` fails, or waits until it is killed |
| FSx            | `CreateStorageVirtualMachine`                                                                                                           | `fsx-ontap` fails                                        |
| Glacier        | `AddTagsToVault`                                                                                                                        | `glacier-simple` fails                                   |
| Kendra         | `CreateDataSource`, `CreateFaq`, `CreateQuerySuggestionsBlockList`                                                                      | `kendra-simple` fails                                    |
| Rekognition    | `CreateStreamProcessor`                                                                                                                 | `kinesis-video-rekognition-lambda` fails                 |
| WorkSpacesWeb  | `ListBrowserSettings`, `ListNetworkSettings`, `ListUserSettings`                                                                        | `workspaces-web-simple` is excluded                      |
| LicenseManager | `AcceptGrant`                                                                                                                           | `licensemanager-simple` fails                            |
| QuickSight     | `DeleteAccountSubscription`                                                                                                             | `quicksight-simple` fails                                |
| SecurityHub    | `EnableImportFindingsForProduct`, `UpdateOrganizationConfiguration`                                                                     | `securityhub-simple` waits until it is killed            |
| ServiceCatalog | `DescribeProvisioningArtifact`                                                                                                          | `servicecatalog-simple` waits until it is killed         |
| VpcLattice     | `ListTargetGroups`                                                                                                                      | `vpc-lattice-simple` and `vpc-lattice-cousous` fail      |
| Glue           | `ListDevEndpoints`, `GetUserDefinedFunctions`                                                                                           | none, `gc` takes the lists as empty                      |
| AppRunner      | `ListAutoScalingConfigurations`, `ListConnections`, `ListObservabilityConfigurations`, `ListVpcConnectors`, `ListVpcIngressConnections` | none, `gc` takes the lists as empty                      |

`gc` also lists the types that an example does not use, so one missing operation used to stop many examples. A list which is not implemented is now empty, only when `AWS_ENDPOINT_URL` is set: see [getListHof.js](../../../providers/aws/getListHof.js).

### Data owned by AWS

| Missing on the emulator                                                                     | Examples                                                                                                                          |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Aurora MySQL `8.0.mysql_aurora.3.10.6`                                                      | `apigw-http-api-lambda-rds-proxy`, `auroraserverless-secretsmanager`, `fargate-aurora-serverless-cdk`, `lambda-aurora-serverless` |
| PostgreSQL `17.12`                                                                          | `postgres`                                                                                                                        |
| Image `Amazon Linux 2 LTS Arm64 AMI 2.0.20261223.0` (missing `LTS Arm64` in description, [aws-emulator#1117](https://github.com/aws/aws-emulator/issues/1117)) | `launchTemplate-simple`, `launchTemplate-sg`, `autoScalingGroup`                                                                  |
| Image `Amazon Linux AMI 2.0.20261221 x86_64 ECS HVM GP2`                                    | `ecs-simple`, `ecs-cli`                                                                                                           |
| Policy `AWSLambdaInvocation-DynamoDB`                                                       | `s3-lambda-dynamodb-cdk`                                                                                                          |
| Policy `AWSTransferFullAccess`                                                              | `transfer-sftp-efs`                                                                                                               |
| Policy `AmazonWorkSpacesSelfServiceAccess`                                                  | `workspaces-simple`                                                                                                               |
| Policy `AmazonSSMDirectoryServiceAccess`                                                    | `ssm-activation`                                                                                                                  |
| Layer `AWS-AppConfig-Extension:82` ([aws-emulator#887](https://github.com/aws/aws-emulator/issues/887)) | `appconfig-feature-flag-sam`                                                                                                      |
| Layer `LambdaAdapterLayerX86:3`, published by another account ([aws-emulator#887](https://github.com/aws/aws-emulator/issues/887)) | `lambda-web-adapter-cdk`                                                                                                          |
| Service principal `lexv2.amazonaws.com`                                                     | `lex-simple`                                                                                                                      |
| Parameter `action` of the document `AmazonCloudWatch-ManageAgent`                           | `ssm-association`                                                                                                                 |
| Field `tgw-pair-attachment-id` in the format of the flow logs ([aws-emulator#1124](https://github.com/aws/aws-emulator/issues/1124)) | `flow-logs-tgw`, `flow-logs-tgw-vpn`                                                                                              |
| Component `amazon-cloudwatch-agent-linux`                                                   | `imagebuilder-docker`, `imagebuilder-win`                                                                                         |
| Solution stack `64bit Amazon Linux 2 v5.6.0 running Node.js 16`, and the sample application | `elasticbeanstalk-simple`                                                                                                         |

### Accounts and addresses

- **One account, `000000000000`.** An example whose `config.js` names a profile fails, `ecs-grucloud` for instance.
- **S3 Control does not work.** The SDK puts the account in the host, `https://000000000000.127.0.0.1:9297`, which is not a valid URL: `s3-accesspoint` and `control-tower-simple` fail.
- **The URL of a queue is different:** `https://127.0.0.1:9297/<account>/<name>`. `gc` compares the account and the name only.
- **The DNS name of a load balancer is local:** `127.0.0.1:<port>`. Route 53 refuses an alias to it: `ecs-taskset` and `routing-failover-policy` fail.
- **The regions are not separate for EC2 ([aws-emulator#1122](https://github.com/aws/aws-emulator/issues/1122)).** After a request to another region, the default internet gateway and DHCP options of this region are also listed in `us-east-1`, without their VPC. `gc` then fails for all the next examples with EC2: `devicefarm-simple`, in `us-west-2`, is excluded.
- **No organization.** Organizations answers `AWSOrganizationsNotInUseException`, as AWS does for an account without an organization: `gc` takes the lists as empty. `guardduty-simple`, `auditmanager-simple`, `resource-share` and `redshiftserverless-simple` need an organization or its accounts: the last two wait for them until they are killed.
- **IAM Identity Center is the one of an account**, not of an organization, and refuses some operations: `ssoadmin-simple` waits until it is killed.
- **HTTP/1.1 only.** The SDK calls Kinesis with HTTP/2, and each request timed out. `gc` uses HTTP/1.1 when `AWS_ENDPOINT_URL` is set.
- **Nothing is kept:** stopping the emulator deletes its resources.

## What the emulator does differently

The operation works, but its response is not the one of AWS. Without the changes below, `gc apply` plans an update each time, or `gencode` writes other code.

### Default values that AWS leaves out

| Resource                                     | Returned by the emulator                                                               |
| -------------------------------------------- | -------------------------------------------------------------------------------------- |
| API Gateway `RestApi`, `Authorizer`          | `authorizerResultTtlInSeconds: 300`                                                    |
| API Gateway `RestApi`                        | the models `Empty` and `Error`, also when a schema without them is uploaded            |
| API Gateway v2 `Api`                         | `AllowCredentials: false`                                                              |
| AppConfig `ExtensionAssociation`             | `Parameters: {}`                                                                       |
| Cognito `UserPoolClient`                     | the authentication flows, when none is specified                                       |
| RDS `DBCluster`                              | `BacktrackWindow: 0`, `GlobalWriteForwardingRequested: false`, `MonitoringInterval: 0` |
| RDS `DBInstance`                             | `DBInstanceAutomatedBackupsReplications: []`                                           |
| DocDB Elastic `Cluster`                      | the opposite: `authType` is missing                                                    |
| RDS `OptionGroup`                            | more settings of the options                                                           |
| SSM `MaintenanceWindowTask` without a target | `Targets: []`, `MaxConcurrency: "1"`, `MaxErrors: "1"`                                 |

`gc` ignores all of these. It does not handle these ones, which `gencode` still writes:

| Resource                                    | Returned by the emulator                 |
| ------------------------------------------- | ---------------------------------------- |
| API Gateway v2 `Integration` of a WebSocket | `IntegrationResponseSelectionExpression` |
| CloudFront `Function`                       | `Comment: ""`, `Status: "UNASSOCIATED"`  |
| EC2 `Volume`                                | `FastRestored: false`                    |
| Load balancer `Listener`                    | `Weight: 1` on a target group            |

### Order

The emulator does not return the keys and some lists in the order of AWS: the integrations and parameters of API Gateway, the logging configuration of Step Functions, the principal tags of Cognito. `gc` sorts them where the order means nothing, and `gencode` keeps the order of the keys of the existing `resources.js`.

### Behavior

| Resource                           | AWS                                                       | Emulator                                                      | In `gc`                                                                |
| ---------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------- |
| IAM policy                         | accepts several statements with an empty `Sid`            | refuses a repeated `Sid`                                      | an empty `Sid` is not sent, nor written                                |
| API Gateway v2 `Deployment`        | describes the automatic deployments                       | gives them no description, and keeps several for an API       | uses the one of the stage, ignores the description of an automatic one |
| RDS `DBSubnetGroup`                | finds the tags of the groups it lists                     | lists the group `default`, then does not find it for its tags | a group which is not found has no tags                                 |
| SSM `ServiceSetting`               | the default of the log settings is `None`, or a log group | their default is `$None`                                      | relies on `Status: "Default"`                                          |
| SQS `Queue`                        | may not find a queue right after its creation             | finds it at once                                              | reads the queue again after 60 seconds, on AWS only                    |
| EKS node group                     | tags the launch template it creates                       | does not tag it                                               | recognises its name: `eks-` and a UUID                                 |
| S3 bucket policy for the flow logs | keeps `AWSLogDeliveryWrite`                               | names it `AWSLogDeliveryWrite1`                               | not handled                                                            |
| ECS `TaskSet`                      | gives the ARN of its service as `service/api`             | gives `service/cluster/api`                                   | reads the last part of the ARN                                         |
| DocDB `DBSubnetGroup`              | has two subnets at least                                  | lists the group `default`, without subnets                    | a group may have no subnets                                            |
| ElastiCache `User`                 | accepts `Passwords` next to `AuthenticationMode`          | wants them in it                                              | sends them in `AuthenticationMode`                                     |
| MQ `Broker`, `Configuration`       | names the engine `ActiveMQ`                               | only accepts `ACTIVEMQ`                                       | not handled, `mq-simple` is excluded                                   |
| CodeCommit `ApprovalRuleTemplate`  | accepts `"*"` for the branches and the members            | refuses it ([aws-emulator#1118](https://github.com/aws/aws-emulator/issues/1118)) | not handled, `codecommit-simple` is excluded                           |

## Failures which are not clear yet

These examples fail on the emulator, but the emulator may be right. Check them on AWS before calling it a difference.

| Example                       | Error                                                          | What we know                                                                   |
| ----------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `placement-group-cluster`     | `r6i.large` is not supported in `us-east-1f`                   | The instance types of a zone may be the same on AWS.                           |
| `application-insights-simple` | the resource group `ApplicationInsights-my-app` does not exist | `ACCOUNT_BASED` does not require a pre-existing group on AWS ([aws-emulator#1116](https://github.com/aws/aws-emulator/issues/1116)). |
| `dms-replication-instance`    | invalid value for `compressionType` in `S3Settings`            | Emulator rejects uppercase `"NONE"`, accepts `"none"` ([aws-emulator#1120](https://github.com/aws/aws-emulator/issues/1120)). |
| `medialive-simple`            | `audioSelectorName` is required                                | The channel generated on AWS has none, although the documentation requires it. |
| `msk-serverless`              | `zookeeper.session.timeout.ms` is not supported                | The newer versions of Kafka do not use ZooKeeper.                              |
| `resourceexplorer2-simple`    | the view `all-resources` already exists                        | It may be created with the index, on AWS too.                                  |
| `synthetics-simple`           | `MemoryInMB` must be a multiple of 64                          | The value 1000 comes from a `resources.js` generated on AWS.                   |

## Bugs that the emulator revealed

They are not differences between AWS and the emulator, and are fixed.

- **SSM `ServiceSetting`:** a setting is reset, never deleted. `gc` waited for it to disappear, for hours.
- **RDS `OptionGroup`:** the settings were compared by position, not by name.
- **EC2 `Route` to a gateway endpoint:** `gc` added a route table that the endpoint already had, which the emulator refuses.
- **EC2 `Route` to a VPN gateway:** `gc` created it before the gateway was attached to the VPC.
- **Aps `RuleGroupsNamespace` and `AlertManagerDefinition`:** `gc` failed to read them.
- **Accounts without an organization:** `gc` failed to list the resources of Audit Manager and GuardDuty.
- **Kinesis `Stream`:** `gc` created it with a list of tags, instead of a map.
- **ElastiCache `ReplicationGroup`:** a blank description was not sent, although it is required.
- **GuardDuty `OrganizationConfiguration`:** both `AutoEnable` and `AutoEnableOrganizationMembers` were sent.
- **EMR `Cluster`:** `gencode` did not write the instance groups, so the cluster could not be created again.
- **DocDB Elastic `Cluster`:** each plan had an update, because the password is never returned.
- **MemoryDB `ParameterGroup`:** `gc` failed right after the creation.
- **RDS and Neptune `DBInstance`:** the storage type was sent for an instance of a cluster, which has none.
- **WorkSpaces Web `Portal`:** `gc` took the status `Incomplete` as an error, although a portal has it until its settings are created.
- **Redshift Serverless `Snapshot`:** `gc` did not wait for the workgroup.
- **`vpc-simple`:** its test asked for DNS hostnames without DNS support, which AWS does not allow either.
- **`gencode`:** the keys of an existing `resources.js` changed places when the API returned them in another order.

## Before committing resources.js

A run on the emulator rewrites the `resources.js` of the examples which pass. Restore a file when its diff has:

- another version of an image, usually an older one: `Amazon Linux 2 AMI 2.0.20260728.0`,
- another name created by AWS: `eks-cluster-sg-my-cluster-8754490534`, `AWSLogDeliveryWrite1`,
- a default value of the second table of [Default values that AWS leaves out](#default-values-that-aws-leaves-out).

Then keep only the intended changes, or generate the file on AWS.

## Adding a difference

1. Look for the error or the value in the log of the example, and check what AWS does: its documentation, or a `resources.js` generated on AWS.
2. A default value goes in `propertiesDefault`, unless AWS refuses it at creation: `propertiesDefault` is also sent to AWS. In this case, remove it in `filterLive`.
3. Ignore a precise error, `DBSubnetGroupNotFoundFault` for instance, not all of them: a refused permission must still be reported.
4. Write an offline test with the response of the emulator, check that it fails without the fix, and add the difference here.
5. When the example cannot work on the emulator, add it to `exclude` in [config.emulator.json](../config.emulator.json). Remove it when a new version of the emulator supports it.

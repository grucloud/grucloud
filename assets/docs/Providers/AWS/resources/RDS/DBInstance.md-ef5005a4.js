// docs/Providers/AWS/resources/RDS/DBInstance.md
var frontmatter = {
	"id": "DBInstance",
	"title": "DB Instance"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="db-instance">DB Instance</h1>
<p>Manages a <a href="https://console.aws.amazon.com/rds/home?#databases:">DB Instance</a>.</p>
<h2 id="example">Example</h2>
<p>Deploy a postgres database:</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DBInstance&quot;,
    group: &quot;RDS&quot;,
    properties: ({ config }) => ({
      DBInstanceIdentifier: &quot;db-instance&quot;,
      DBInstanceClass: &quot;db.t3.micro&quot;,
      Engine: &quot;postgres&quot;,
      EngineVersion: &quot;12.5&quot;,
      AllocatedStorage: 20,
      MaxAllocatedStorage: 1000,
      PubliclyAccessible: true,
      PreferredBackupWindow: &quot;22:10-22:40&quot;,
      PreferredMaintenanceWindow: &quot;fri:23:40-sat:00:10&quot;,
      BackupRetentionPeriod: 1,
      MasterUsername: process.env.DB_INSTANCE_MASTER_USERNAME,
      MasterUserPassword: process.env.DB_INSTANCE_MASTER_USER_PASSWORD,
    }),
    dependencies: () => ({
      dbSubnetGroup: &quot;subnet-group-postgres&quot;,
      securityGroups: [&quot;security-group&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DBInstance"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RDS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">DBInstanceIdentifier</span>: <span class="hljs-string">"db-instance"</span>,
      <span class="hljs-title class_">DBInstanceClass</span>: <span class="hljs-string">"db.t3.micro"</span>,
      <span class="hljs-title class_">Engine</span>: <span class="hljs-string">"postgres"</span>,
      <span class="hljs-title class_">EngineVersion</span>: <span class="hljs-string">"12.5"</span>,
      <span class="hljs-title class_">AllocatedStorage</span>: <span class="hljs-number">20</span>,
      <span class="hljs-title class_">MaxAllocatedStorage</span>: <span class="hljs-number">1000</span>,
      <span class="hljs-title class_">PubliclyAccessible</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">PreferredBackupWindow</span>: <span class="hljs-string">"22:10-22:40"</span>,
      <span class="hljs-title class_">PreferredMaintenanceWindow</span>: <span class="hljs-string">"fri:23:40-sat:00:10"</span>,
      <span class="hljs-title class_">BackupRetentionPeriod</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">MasterUsername</span>: process.<span class="hljs-property">env</span>.<span class="hljs-property">DB_INSTANCE_MASTER_USERNAME</span>,
      <span class="hljs-title class_">MasterUserPassword</span>: process.<span class="hljs-property">env</span>.<span class="hljs-property">DB_INSTANCE_MASTER_USER_PASSWORD</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">dbSubnetGroup</span>: <span class="hljs-string">"subnet-group-postgres"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"security-group"</span>],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/postgres">postgres</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/aurora-v2">aurora-v2</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-rds/interfaces/createdbinstancecommandinput.html">CreateDBInstanceCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./DBSubnetGroup.md">RDS DB Subnet Group</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t DBInstance
" style="position: relative;">gc l -t DBInstance
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBInstance from aws                                             │
├────────────────────────────────────────────────────────────────────────┤
│ name: db-instance                                                      │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DBInstanceIdentifier: db-instance                                    │
│   DBInstanceClass: db.t2.micro                                         │
│   Engine: postgres                                                     │
│   DBInstanceStatus: available                                          │
│   MasterUsername: postgres                                             │
│   Endpoint:                                                            │
│     Address: db-instance.c8mtxauy5ngp.us-east-1.rds.amazonaws.com      │
│     Port: 5432                                                         │
│     HostedZoneId: Z2R2ITUGPM61AM                                       │
│   AllocatedStorage: 20                                                 │
│   InstanceCreateTime: 2022-03-09T20:47:12.440Z                         │
│   PreferredBackupWindow: 22:10-22:40                                   │
│   BackupRetentionPeriod: 1                                             │
│   DBSecurityGroups: []                                                 │
│   VpcSecurityGroups:                                                   │
│     - VpcSecurityGroupId: sg-048ed7ed0716e19f2                         │
│       Status: active                                                   │
│   DBParameterGroups:                                                   │
│     - DBParameterGroupName: default.postgres12                         │
│       ParameterApplyStatus: in-sync                                    │
│   AvailabilityZone: us-east-1a                                         │
│   DBSubnetGroup:                                                       │
│     DBSubnetGroupName: subnet-group-postgres                           │
│     DBSubnetGroupDescription: db subnet group                          │
│     VpcId: vpc-0d5b0c96f249946d7                                       │
│     SubnetGroupStatus: Complete                                        │
│     Subnets:                                                           │
│       - SubnetIdentifier: subnet-0ffb0ef569d4a8716                     │
│         SubnetAvailabilityZone:                                        │
│           Name: us-east-1a                                             │
│         SubnetOutpost:                                                 │
│         SubnetStatus: Active                                           │
│       - SubnetIdentifier: subnet-0fa8cee733fa0d508                     │
│         SubnetAvailabilityZone:                                        │
│           Name: us-east-1b                                             │
│         SubnetOutpost:                                                 │
│         SubnetStatus: Active                                           │
│   PreferredMaintenanceWindow: fri:23:40-sat:00:10                      │
│   PendingModifiedValues:                                               │
│   LatestRestorableTime: 2022-03-09T22:04:32.000Z                       │
│   MultiAZ: false                                                       │
│   EngineVersion: 12.6                                                  │
│   AutoMinorVersionUpgrade: true                                        │
│   ReadReplicaDBInstanceIdentifiers: []                                 │
│   LicenseModel: postgresql-license                                     │
│   OptionGroupMemberships:                                              │
│     - OptionGroupName: default:postgres-12                             │
│       Status: in-sync                                                  │
│   PubliclyAccessible: true                                             │
│   StorageType: gp2                                                     │
│   DbInstancePort: 0                                                    │
│   StorageEncrypted: false                                              │
│   DbiResourceId: db-CHPXAN6BYZBXLQJSNTKWT3IZ4Y                         │
│   CACertificateIdentifier: rds-ca-2019                                 │
│   DomainMemberships: []                                                │
│   CopyTagsToSnapshot: false                                            │
│   MonitoringInterval: 0                                                │
│   DBInstanceArn: arn:aws:rds:us-east-1:840541460064:db:db-instance     │
│   IAMDatabaseAuthenticationEnabled: false                              │
│   PerformanceInsightsEnabled: false                                    │
│   DeletionProtection: false                                            │
│   AssociatedRoles: []                                                  │
│   MaxAllocatedStorage: 1000                                            │
│   CustomerOwnedIpEnabled: false                                        │
│   ActivityStreamStatus: stopped                                        │
│   BackupTarget: region                                                 │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: @grucloud/example-aws-rds-postgres                        │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: mykey2                                                      │
│       Value: myvalue                                                   │
│     - Key: Name                                                        │
│       Value: db-instance                                               │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├─────────────────┬─────────────────────────────────────────────────────┤
│ RDS::DBInstance │ db-instance                                         │
└─────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t DBInstance&quot; executed in 4s, 216 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBInstance from aws                                             │
├────────────────────────────────────────────────────────────────────────┤
│ name: db-instance                                                      │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DBInstanceIdentifier: db-instance                                    │
│   DBInstanceClass: db.t2.micro                                         │
│   Engine: postgres                                                     │
│   DBInstanceStatus: available                                          │
│   MasterUsername: postgres                                             │
│   Endpoint:                                                            │
│     Address: db-instance.c8mtxauy5ngp.us-east-1.rds.amazonaws.com      │
│     Port: 5432                                                         │
│     HostedZoneId: Z2R2ITUGPM61AM                                       │
│   AllocatedStorage: 20                                                 │
│   InstanceCreateTime: 2022-03-09T20:47:12.440Z                         │
│   PreferredBackupWindow: 22:10-22:40                                   │
│   BackupRetentionPeriod: 1                                             │
│   DBSecurityGroups: []                                                 │
│   VpcSecurityGroups:                                                   │
│     - VpcSecurityGroupId: sg-048ed7ed0716e19f2                         │
│       Status: active                                                   │
│   DBParameterGroups:                                                   │
│     - DBParameterGroupName: default.postgres12                         │
│       ParameterApplyStatus: in-sync                                    │
│   AvailabilityZone: us-east-1a                                         │
│   DBSubnetGroup:                                                       │
│     DBSubnetGroupName: subnet-group-postgres                           │
│     DBSubnetGroupDescription: db subnet group                          │
│     VpcId: vpc-0d5b0c96f249946d7                                       │
│     SubnetGroupStatus: Complete                                        │
│     Subnets:                                                           │
│       - SubnetIdentifier: subnet-0ffb0ef569d4a8716                     │
│         SubnetAvailabilityZone:                                        │
│           Name: us-east-1a                                             │
│         SubnetOutpost:                                                 │
│         SubnetStatus: Active                                           │
│       - SubnetIdentifier: subnet-0fa8cee733fa0d508                     │
│         SubnetAvailabilityZone:                                        │
│           Name: us-east-1b                                             │
│         SubnetOutpost:                                                 │
│         SubnetStatus: Active                                           │
│   PreferredMaintenanceWindow: fri:23:40-sat:00:10                      │
│   PendingModifiedValues:                                               │
│   LatestRestorableTime: 2022-03-09T22:04:32.000Z                       │
│   MultiAZ: false                                                       │
│   EngineVersion: 12.6                                                  │
│   AutoMinorVersionUpgrade: true                                        │
│   ReadReplicaDBInstanceIdentifiers: []                                 │
│   LicenseModel: postgresql-license                                     │
│   OptionGroupMemberships:                                              │
│     - OptionGroupName: default:postgres-12                             │
│       Status: in-sync                                                  │
│   PubliclyAccessible: true                                             │
│   StorageType: gp2                                                     │
│   DbInstancePort: 0                                                    │
│   StorageEncrypted: false                                              │
│   DbiResourceId: db-CHPXAN6BYZBXLQJSNTKWT3IZ4Y                         │
│   CACertificateIdentifier: rds-ca-2019                                 │
│   DomainMemberships: []                                                │
│   CopyTagsToSnapshot: false                                            │
│   MonitoringInterval: 0                                                │
│   DBInstanceArn: arn:aws:rds:us-east-1:840541460064:db:db-instance     │
│   IAMDatabaseAuthenticationEnabled: false                              │
│   PerformanceInsightsEnabled: false                                    │
│   DeletionProtection: false                                            │
│   AssociatedRoles: []                                                  │
│   MaxAllocatedStorage: 1000                                            │
│   CustomerOwnedIpEnabled: false                                        │
│   ActivityStreamStatus: stopped                                        │
│   BackupTarget: region                                                 │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: @grucloud/example-aws-rds-postgres                        │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: mykey2                                                      │
│       Value: myvalue                                                   │
│     - Key: Name                                                        │
│       Value: db-instance                                               │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├─────────────────┬─────────────────────────────────────────────────────┤
│ RDS::DBInstance │ db-instance                                         │
└─────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t DBInstance" executed in 4s, 216 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

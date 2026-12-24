// docs/Providers/AWS/resources/RDS/DBCluster.md
var frontmatter = {
	"id": "DBCluster",
	"title": "DB Cluster"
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
var contentHtml = `<h1 id="db-cluster">DB Cluster</h1>
<p>Manages a <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html">DB Cluster</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DBCluster&quot;,
    group: &quot;RDS&quot;,
    properties: ({ config }) => ({
      DatabaseName: &quot;dev&quot;,
      DBClusterIdentifier: &quot;cluster-postgres-stateless&quot;,
      Engine: &quot;aurora-postgresql&quot;,
      EngineVersion: &quot;10.14&quot;,
      EngineMode: &quot;serverless&quot;,
      Port: 5432,
      PreferredBackupWindow: &quot;01:39-02:09&quot;,
      PreferredMaintenanceWindow: &quot;sun:00:47-sun:01:17&quot;,
      ScalingConfiguration: {
        MinCapacity: 2,
        MaxCapacity: 4,
        AutoPause: true,
        SecondsUntilAutoPause: 300,
        TimeoutAction: &quot;RollbackCapacityChange&quot;,
        SecondsBeforeTimeout: 300,
      },
      MasterUsername: process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USERNAME,
      MasterUserPassword:
        process.env.CLUSTER_POSTGRES_STATELESS_MASTER_USER_PASSWORD,
      AvailabilityZones: [\`\${config.region}a\`, \`\${config.region}b\`],
    }),
    dependencies: () => ({
      dbSubnetGroup: &quot;subnet-group-postgres-stateless&quot;,
      securityGroups: [&quot;security-group-postgres&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DBCluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RDS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">DatabaseName</span>: <span class="hljs-string">"dev"</span>,
      <span class="hljs-title class_">DBClusterIdentifier</span>: <span class="hljs-string">"cluster-postgres-stateless"</span>,
      <span class="hljs-title class_">Engine</span>: <span class="hljs-string">"aurora-postgresql"</span>,
      <span class="hljs-title class_">EngineVersion</span>: <span class="hljs-string">"10.14"</span>,
      <span class="hljs-title class_">EngineMode</span>: <span class="hljs-string">"serverless"</span>,
      <span class="hljs-title class_">Port</span>: <span class="hljs-number">5432</span>,
      <span class="hljs-title class_">PreferredBackupWindow</span>: <span class="hljs-string">"01:39-02:09"</span>,
      <span class="hljs-title class_">PreferredMaintenanceWindow</span>: <span class="hljs-string">"sun:00:47-sun:01:17"</span>,
      <span class="hljs-title class_">ScalingConfiguration</span>: {
        <span class="hljs-title class_">MinCapacity</span>: <span class="hljs-number">2</span>,
        <span class="hljs-title class_">MaxCapacity</span>: <span class="hljs-number">4</span>,
        <span class="hljs-title class_">AutoPause</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-title class_">SecondsUntilAutoPause</span>: <span class="hljs-number">300</span>,
        <span class="hljs-title class_">TimeoutAction</span>: <span class="hljs-string">"RollbackCapacityChange"</span>,
        <span class="hljs-title class_">SecondsBeforeTimeout</span>: <span class="hljs-number">300</span>,
      },
      <span class="hljs-title class_">MasterUsername</span>: process.<span class="hljs-property">env</span>.<span class="hljs-property">CLUSTER_POSTGRES_STATELESS_MASTER_USERNAME</span>,
      <span class="hljs-title class_">MasterUserPassword</span>:
        process.<span class="hljs-property">env</span>.<span class="hljs-property">CLUSTER_POSTGRES_STATELESS_MASTER_USER_PASSWORD</span>,
      <span class="hljs-title class_">AvailabilityZones</span>: [<span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>a\`</span>, <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>b\`</span>],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">dbSubnetGroup</span>: <span class="hljs-string">"subnet-group-postgres-stateless"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"security-group-postgres"</span>],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/aurora-v2">aurora-v2</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/postgres-stateless">stateless postgres</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/auroraserverless-secretsmanager">auroraserverless-secretsmanager</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">fargate-aurora-serverless-cdk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/lambda-aurora-serverless">lambda-aurora-serverless</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-rds/interfaces/createdbclustercommandinput.html">CreateDBClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../ApplicationAutoScaling/Target.md">ApplicationAutoScaling Target</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="./DBSubnetGroup.md">RDS DB Subnet Group</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t DBCluster
" style="position: relative;">gc l -t DBCluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBCluster from aws                                                               │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sam-app-mysql-cluster                                                             │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   AllocatedStorage: 1                                                                   │
│   AvailabilityZones:                                                                    │
│     - &quot;us-east-1c&quot;                                                                      │
│     - &quot;us-east-1b&quot;                                                                      │
│     - &quot;us-east-1a&quot;                                                                      │
│   BackupRetentionPeriod: 1                                                              │
│   DatabaseName: mylab                                                                   │
│   DBClusterIdentifier: sam-app-mysql-cluster                                            │
│   DBClusterParameterGroup: default.aurora-mysql5.7                                      │
│   DBSubnetGroup: sam-app-db-subnet-group                                                │
│   Status: available                                                                     │
│   EarliestRestorableTime: 2022-07-31T10:44:54.832Z                                      │
│   Endpoint: sam-app-mysql-cluster.cluster-c8mtxauy5ngp.us-east-1.rds.amazonaws.com      │
│   ReaderEndpoint: sam-app-mysql-cluster.cluster-ro-c8mtxauy5ngp.us-east-1.rds.amazonaw… │
│   MultiAZ: false                                                                        │
│   Engine: aurora-mysql                                                                  │
│   EngineVersion: 5.7.mysql_aurora.2.09.1                                                │
│   LatestRestorableTime: 2022-07-31T10:44:54.832Z                                        │
│   Port: 3306                                                                            │
│   MasterUsername: masteruser                                                            │
│   PreferredBackupWindow: 04:46-05:16                                                    │
│   PreferredMaintenanceWindow: sat:03:48-sat:04:18                                       │
│   ReadReplicaIdentifiers: []                                                            │
│   DBClusterMembers:                                                                     │
│     - DBInstanceIdentifier: sam-app-mysql-node-1                                        │
│       IsClusterWriter: true                                                             │
│       DBClusterParameterGroupStatus: in-sync                                            │
│       PromotionTier: 1                                                                  │
│   VpcSecurityGroups:                                                                    │
│     - VpcSecurityGroupId: sg-0aff4515ca0c4cb9f                                          │
│       Status: active                                                                    │
│   HostedZoneId: Z2R2ITUGPM61AM                                                          │
│   StorageEncrypted: true                                                                │
│   KmsKeyId: arn:aws:kms:us-east-1:840541460064:key/4e874476-fc25-4ae2-8be9-5b8b96ecc637 │
│   DbClusterResourceId: cluster-LVLUGN7S7NXWVOIR2QFX63GBCE                               │
│   DBClusterArn: arn:aws:rds:us-east-1:840541460064:cluster:sam-app-mysql-cluster        │
│   AssociatedRoles: []                                                                   │
│   IAMDatabaseAuthenticationEnabled: false                                               │
│   ClusterCreateTime: 2022-07-31T10:43:26.794Z                                           │
│   BacktrackWindow: 86400                                                                │
│   EngineMode: provisioned                                                               │
│   DeletionProtection: false                                                             │
│   HttpEndpointEnabled: false                                                            │
│   ActivityStreamStatus: stopped                                                         │
│   CopyTagsToSnapshot: false                                                             │
│   CrossAccountClone: false                                                              │
│   DomainMemberships: []                                                                 │
│   AutoMinorVersionUpgrade: false                                                        │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: apigw-http-api-lambda-rds-proxy                                            │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: Name                                                                         │
│       Value: sam-app-mysql-cluster                                                      │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├────────────────┬───────────────────────────────────────────────────────────────────────┤
│ RDS::DBCluster │ sam-app-mysql-cluster                                                 │
└────────────────┴───────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t DBCluster&quot; executed in 5s, 113 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBCluster from aws                                                               │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: sam-app-mysql-cluster                                                             │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   AllocatedStorage: 1                                                                   │
│   AvailabilityZones:                                                                    │
│     - "us-east-1c"                                                                      │
│     - "us-east-1b"                                                                      │
│     - "us-east-1a"                                                                      │
│   BackupRetentionPeriod: 1                                                              │
│   DatabaseName: mylab                                                                   │
│   DBClusterIdentifier: sam-app-mysql-cluster                                            │
│   DBClusterParameterGroup: default.aurora-mysql5.7                                      │
│   DBSubnetGroup: sam-app-db-subnet-group                                                │
│   Status: available                                                                     │
│   EarliestRestorableTime: 2022-07-31T10:44:54.832Z                                      │
│   Endpoint: sam-app-mysql-cluster.cluster-c8mtxauy5ngp.us-east-1.rds.amazonaws.com      │
│   ReaderEndpoint: sam-app-mysql-cluster.cluster-ro-c8mtxauy5ngp.us-east-1.rds.amazonaw… │
│   MultiAZ: false                                                                        │
│   Engine: aurora-mysql                                                                  │
│   EngineVersion: 5.7.mysql_aurora.2.09.1                                                │
│   LatestRestorableTime: 2022-07-31T10:44:54.832Z                                        │
│   Port: 3306                                                                            │
│   MasterUsername: masteruser                                                            │
│   PreferredBackupWindow: 04:46-05:16                                                    │
│   PreferredMaintenanceWindow: sat:03:48-sat:04:18                                       │
│   ReadReplicaIdentifiers: []                                                            │
│   DBClusterMembers:                                                                     │
│     - DBInstanceIdentifier: sam-app-mysql-node-1                                        │
│       IsClusterWriter: true                                                             │
│       DBClusterParameterGroupStatus: in-sync                                            │
│       PromotionTier: 1                                                                  │
│   VpcSecurityGroups:                                                                    │
│     - VpcSecurityGroupId: sg-0aff4515ca0c4cb9f                                          │
│       Status: active                                                                    │
│   HostedZoneId: Z2R2ITUGPM61AM                                                          │
│   StorageEncrypted: true                                                                │
│   KmsKeyId: arn:aws:kms:us-east-1:840541460064:key/4e874476-fc25-4ae2-8be9-5b8b96ecc637 │
│   DbClusterResourceId: cluster-LVLUGN7S7NXWVOIR2QFX63GBCE                               │
│   DBClusterArn: arn:aws:rds:us-east-1:840541460064:cluster:sam-app-mysql-cluster        │
│   AssociatedRoles: []                                                                   │
│   IAMDatabaseAuthenticationEnabled: false                                               │
│   ClusterCreateTime: 2022-07-31T10:43:26.794Z                                           │
│   BacktrackWindow: 86400                                                                │
│   EngineMode: provisioned                                                               │
│   DeletionProtection: false                                                             │
│   HttpEndpointEnabled: false                                                            │
│   ActivityStreamStatus: stopped                                                         │
│   CopyTagsToSnapshot: false                                                             │
│   CrossAccountClone: false                                                              │
│   DomainMemberships: []                                                                 │
│   AutoMinorVersionUpgrade: false                                                        │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: apigw-http-api-lambda-rds-proxy                                            │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: Name                                                                         │
│       Value: sam-app-mysql-cluster                                                      │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├────────────────┬───────────────────────────────────────────────────────────────────────┤
│ RDS::DBCluster │ sam-app-mysql-cluster                                                 │
└────────────────┴───────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t DBCluster" executed in 5s, 113 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

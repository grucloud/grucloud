// docs/Providers/AWS/resources/ElastiCache/CacheCluster.md
var frontmatter = {
	"id": "CacheCluster",
	"title": "Cache Cluster"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="cache-cluster">Cache Cluster</h1>
<p>Manages an <a href="https://console.aws.amazon.com/elasticache/home#/">ElastiCache Cluster</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-elasticache/interfaces/createcacheclustercommandinput.html">CreateCacheClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="./CacheParameterGroup.md">ElastiCache Parameter Group</a></li>
<li><a href="./CacheSubnetGroup.md">ElastiCache Subnet Group</a></li>
<li><a href="../Firehose/DeliveryStream.md">Firehose Delivery Stream</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ElastiCache/elasticache-memcached">elasticache memcached</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ElastiCache::Cluster
" style="position: relative;">gc l -t ElastiCache::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 ElastiCache::CacheCluster from aws                                                    │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-001                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-001                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: available                                                         │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1b                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 0                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-001                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: elasticache-redis                                                          │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: mykey                                                                        │
│       Value: myvalue                                                                    │
│     - Key: Name                                                                         │
│       Value: my-cluster-001                                                             │
│                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-002                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-002                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: available                                                         │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1a                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 1                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-002                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: elasticache-redis                                                          │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: mykey                                                                        │
│       Value: myvalue                                                                    │
│     - Key: Name                                                                         │
│       Value: my-cluster-002                                                             │
│                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-003                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-003                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: deleting                                                          │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1a                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 0                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-003                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags: []                                                                              │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├───────────────────────────┬────────────────────────────────────────────────────────────┤
│ ElastiCache::CacheCluster │ my-cluster-001                                             │
│                           │ my-cluster-002                                             │
│                           │ my-cluster-003                                             │
└───────────────────────────┴────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t ElastiCache::CacheCluster&quot; executed in 3s, 107 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 ElastiCache::CacheCluster from aws                                                    │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-001                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-001                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: available                                                         │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1b                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 0                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-001                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: elasticache-redis                                                          │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: mykey                                                                        │
│       Value: myvalue                                                                    │
│     - Key: Name                                                                         │
│       Value: my-cluster-001                                                             │
│                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-002                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-002                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: available                                                         │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1a                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 1                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-002                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags:                                                                                 │
│     - Key: gc-created-by-provider                                                       │
│       Value: aws                                                                        │
│     - Key: gc-managed-by                                                                │
│       Value: grucloud                                                                   │
│     - Key: gc-project-name                                                              │
│       Value: elasticache-redis                                                          │
│     - Key: gc-stage                                                                     │
│       Value: dev                                                                        │
│     - Key: mykey                                                                        │
│       Value: myvalue                                                                    │
│     - Key: Name                                                                         │
│       Value: my-cluster-002                                                             │
│                                                                                         │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster-003                                                                    │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   CacheClusterId: my-cluster-003                                                        │
│   ClientDownloadLandingPage: https://console.aws.amazon.com/elasticache/home#client-do… │
│   CacheNodeType: cache.t2.micro                                                         │
│   Engine: redis                                                                         │
│   EngineVersion: 6.2.6                                                                  │
│   CacheClusterStatus: deleting                                                          │
│   NumCacheNodes: 1                                                                      │
│   PreferredAvailabilityZone: us-east-1a                                                 │
│   CacheClusterCreateTime: 2022-10-27T21:28:11.858Z                                      │
│   PreferredMaintenanceWindow: mon:06:00-mon:07:00                                       │
│   PendingModifiedValues:                                                                │
│   CacheParameterGroup:                                                                  │
│     CacheParameterGroupName: my-parameter-group                                         │
│     ParameterApplyStatus: in-sync                                                       │
│     CacheNodeIdsToReboot: []                                                            │
│   CacheSubnetGroupName: my-subnet-group                                                 │
│   AutoMinorVersionUpgrade: true                                                         │
│   SecurityGroups:                                                                       │
│     - SecurityGroupId: sg-0cc06c2c929f673a0                                             │
│       Status: active                                                                    │
│   ReplicationGroupId: my-cluster                                                        │
│   SnapshotRetentionLimit: 0                                                             │
│   SnapshotWindow: 10:00-11:00                                                           │
│   AuthTokenEnabled: false                                                               │
│   TransitEncryptionEnabled: false                                                       │
│   AtRestEncryptionEnabled: false                                                        │
│   ARN: arn:aws:elasticache:us-east-1:840541460064:cluster:my-cluster-003                │
│   ReplicationGroupLogDeliveryEnabled: true                                              │
│   Tags: []                                                                              │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├───────────────────────────┬────────────────────────────────────────────────────────────┤
│ ElastiCache::CacheCluster │ my-cluster-001                                             │
│                           │ my-cluster-002                                             │
│                           │ my-cluster-003                                             │
└───────────────────────────┴────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t ElastiCache::CacheCluster" executed in 3s, 107 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

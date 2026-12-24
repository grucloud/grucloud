// docs/Providers/AWS/resources/MemoryDB/Cluster.md
var frontmatter = {
	"id": "Cluster",
	"title": "Cluster"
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
var contentHtml = `<h1 id="cluster">Cluster</h1>
<p>Manages a <a href="https://console.aws.amazon.com/memorydb/home?#/clusters">MemoryDB Cluster</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cluster&quot;,
    group: &quot;MemoryDB&quot;,
    properties: ({}) => ({
      EngineVersion: &quot;6.2&quot;,
      MaintenanceWindow: &quot;sun:07:00-sun:08:00&quot;,
      Name: &quot;my-cluster&quot;,
      NodeType: &quot;db.t4g.small&quot;,
      NumberOfShards: 1,
      SnapshotWindow: &quot;09:00-10:00&quot;,
    }),
    dependencies: ({}) => ({
      acl: &quot;my-acl&quot;,
      parameterGroup: &quot;param-group&quot;,
      securityGroups: [&quot;sg::vpc::default&quot;],
      subnetGroup: &quot;subnet-group&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MemoryDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">EngineVersion</span>: <span class="hljs-string">"6.2"</span>,
      <span class="hljs-title class_">MaintenanceWindow</span>: <span class="hljs-string">"sun:07:00-sun:08:00"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-cluster"</span>,
      <span class="hljs-title class_">NodeType</span>: <span class="hljs-string">"db.t4g.small"</span>,
      <span class="hljs-title class_">NumberOfShards</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">SnapshotWindow</span>: <span class="hljs-string">"09:00-10:00"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">acl</span>: <span class="hljs-string">"my-acl"</span>,
      <span class="hljs-attr">parameterGroup</span>: <span class="hljs-string">"param-group"</span>,
      <span class="hljs-attr">securityGroups</span>: [<span class="hljs-string">"sg::vpc::default"</span>],
      <span class="hljs-attr">subnetGroup</span>: <span class="hljs-string">"subnet-group"</span>,
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/MemoryDB/memorydb-simple">memorydb simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-memorydb/interfaces/createclustercommandinput.html">CreateClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="./ACL.md">MemoryDB ACL</a></li>
<li><a href="./ParameterGroup.md">MemoryDB Parameter Group</a></li>
<li><a href="./SubnetGroup.md">MemoryDB Subnet Group</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MemoryDB::Cluster
" style="position: relative;">gc l -t MemoryDB::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 MemoryDB::Cluster from aws                                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster                                                             │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   ACLName: my-acl                                                            │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:cluster/my-cluster            │
│   AutoMinorVersionUpgrade: true                                              │
│   ClusterEndpoint:                                                           │
│     Port: 6379                                                               │
│   EnginePatchVersion: 6.2.6                                                  │
│   EngineVersion: 6.2                                                         │
│   MaintenanceWindow: sun:07:00-sun:08:00                                     │
│   Name: my-cluster                                                           │
│   NodeType: db.t4g.small                                                     │
│   NumberOfShards: 1                                                          │
│   ParameterGroupName: param-group                                            │
│   ParameterGroupStatus: in-sync                                              │
│   SecurityGroups:                                                            │
│     - SecurityGroupId: sg-0866160c0d1c4767a                                  │
│       Status: active                                                         │
│   SnapshotRetentionLimit: 1                                                  │
│   SnapshotWindow: 09:00-10:00                                                │
│   Status: creating                                                           │
│   SubnetGroupName: subnet-group                                              │
│   TLSEnabled: true                                                           │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: memorydb-simple                                                 │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: my-cluster                                                      │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────────────┬─────────────────────────────────────────────────────────┤
│ MemoryDB::Cluster │ my-cluster                                              │
└───────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t MemoryDB::Cluster&quot; executed in 3s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 MemoryDB::Cluster from aws                                                 │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-cluster                                                             │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   ACLName: my-acl                                                            │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:cluster/my-cluster            │
│   AutoMinorVersionUpgrade: true                                              │
│   ClusterEndpoint:                                                           │
│     Port: 6379                                                               │
│   EnginePatchVersion: 6.2.6                                                  │
│   EngineVersion: 6.2                                                         │
│   MaintenanceWindow: sun:07:00-sun:08:00                                     │
│   Name: my-cluster                                                           │
│   NodeType: db.t4g.small                                                     │
│   NumberOfShards: 1                                                          │
│   ParameterGroupName: param-group                                            │
│   ParameterGroupStatus: in-sync                                              │
│   SecurityGroups:                                                            │
│     - SecurityGroupId: sg-0866160c0d1c4767a                                  │
│       Status: active                                                         │
│   SnapshotRetentionLimit: 1                                                  │
│   SnapshotWindow: 09:00-10:00                                                │
│   Status: creating                                                           │
│   SubnetGroupName: subnet-group                                              │
│   TLSEnabled: true                                                           │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: memorydb-simple                                                 │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: my-cluster                                                      │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├───────────────────┬─────────────────────────────────────────────────────────┤
│ MemoryDB::Cluster │ my-cluster                                              │
└───────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t MemoryDB::Cluster" executed in 3s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

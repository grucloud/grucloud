// docs/Providers/AWS/resources/Redshift/Cluster.md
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
<p>Manages a <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html">Redshift Cluster</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cluster&quot;,
    group: &quot;Redshift&quot;,
    properties: ({}) => ({
      ClusterIdentifier: &quot;redshift-cluster-1&quot;,
      NodeType: &quot;dc2.large&quot;,
      ClusterParameterGroups: [
        {
          ParameterGroupName: &quot;group-1&quot;,
        },
      ],
      ClusterSubnetGroupName: &quot;cluster-subnet-group-1&quot;,
      NumberOfNodes: 2,
      EnhancedVpcRouting: true,
      TotalStorageCapacityInMegaBytes: 400000,
      MasterUserPassword: process.env.REDSHIFT_CLUSTER_1_MASTER_USER_PASSWORD,
    }),
    dependencies: ({}) => ({
      clusterSubnetGroup: &quot;cluster-subnet-group-1&quot;,
      clusterParameterGroups: [&quot;group-1&quot;],
      vpcSecurityGroups: [&quot;sg::vpc::default&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Redshift"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClusterIdentifier</span>: <span class="hljs-string">"redshift-cluster-1"</span>,
      <span class="hljs-title class_">NodeType</span>: <span class="hljs-string">"dc2.large"</span>,
      <span class="hljs-title class_">ClusterParameterGroups</span>: [
        {
          <span class="hljs-title class_">ParameterGroupName</span>: <span class="hljs-string">"group-1"</span>,
        },
      ],
      <span class="hljs-title class_">ClusterSubnetGroupName</span>: <span class="hljs-string">"cluster-subnet-group-1"</span>,
      <span class="hljs-title class_">NumberOfNodes</span>: <span class="hljs-number">2</span>,
      <span class="hljs-title class_">EnhancedVpcRouting</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">TotalStorageCapacityInMegaBytes</span>: <span class="hljs-number">400000</span>,
      <span class="hljs-title class_">MasterUserPassword</span>: process.<span class="hljs-property">env</span>.<span class="hljs-property">REDSHIFT_CLUSTER_1_MASTER_USER_PASSWORD</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">clusterSubnetGroup</span>: <span class="hljs-string">"cluster-subnet-group-1"</span>,
      <span class="hljs-attr">clusterParameterGroups</span>: [<span class="hljs-string">"group-1"</span>],
      <span class="hljs-attr">vpcSecurityGroups</span>: [<span class="hljs-string">"sg::vpc::default"</span>],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Redshift/redshift-simple">redshift simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-redshift/interfaces/createclustercommandinput.html">CreateClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="./ClusterSubnetGroup.md">Redshift Cluster Subnet Group</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t Redshift::Cluster
" style="position: relative;">gc l -t Redshift::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Redshift::Cluster from aws                                                      │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: redshift-cluster-1                                                          │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ClusterIdentifier: redshift-cluster-1                                           │
│   NodeType: dc2.large                                                             │
│   ClusterStatus: available                                                        │
│   ClusterAvailabilityStatus: Available                                            │
│   MasterUsername: awsuser                                                         │
│   DBName: dev                                                                     │
│   Endpoint:                                                                       │
│     Address: redshift-cluster-1.ck96afkwnpca.us-east-1.redshift.amazonaws.com     │
│     Port: 5439                                                                    │
│   ClusterCreateTime: 2022-10-10T19:42:10.383Z                                     │
│   AutomatedSnapshotRetentionPeriod: 1                                             │
│   ManualSnapshotRetentionPeriod: -1                                               │
│   ClusterSecurityGroups: []                                                       │
│   VpcSecurityGroups:                                                              │
│     - VpcSecurityGroupId: sg-0ff054653b90879a7                                    │
│       Status: active                                                              │
│   ClusterParameterGroups:                                                         │
│     - ParameterGroupName: default.redshift-1.0                                    │
│       ParameterApplyStatus: in-sync                                               │
│   ClusterSubnetGroupName: cluster-subnet-group-1                                  │
│   VpcId: vpc-0d760bcfee953174e                                                    │
│   AvailabilityZone: us-east-1a                                                    │
│   PreferredMaintenanceWindow: wed:04:30-wed:05:00                                 │
│   PendingModifiedValues:                                                          │
│   ClusterVersion: 1.0                                                             │
│   AllowVersionUpgrade: true                                                       │
│   NumberOfNodes: 2                                                                │
│   PubliclyAccessible: false                                                       │
│   Encrypted: false                                                                │
│   ClusterPublicKey: ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCgevle0Nu2lIbPdSNJPi7i… │
│                                                                                   │
│   ClusterNodes:                                                                   │
│     - NodeRole: LEADER                                                            │
│       PrivateIPAddress: 10.0.141.9                                                │
│     - NodeRole: COMPUTE-0                                                         │
│       PrivateIPAddress: 10.0.142.229                                              │
│     - NodeRole: COMPUTE-1                                                         │
│       PrivateIPAddress: 10.0.133.48                                               │
│   ClusterRevisionNumber: 41881                                                    │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: redshift-cluster-1                                                   │
│   EnhancedVpcRouting: true                                                        │
│   IamRoles: []                                                                    │
│   MaintenanceTrackName: current                                                   │
│   ElasticResizeNumberOfNodeOptions: [4]                                           │
│   DeferredMaintenanceWindows: []                                                  │
│   NextMaintenanceWindowStartTime: 2022-10-12T04:30:00.000Z                        │
│   AvailabilityZoneRelocationStatus: disabled                                      │
│   ClusterNamespaceArn: arn:aws:redshift:us-east-1:840541460064:namespace:70d80ac… │
│   AquaConfiguration:                                                              │
│     AquaStatus: disabled                                                          │
│     AquaConfigurationStatus: auto                                                 │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────┬──────────────────────────────────────────────────────────────┤
│ Redshift::Cluster │ redshift-cluster-1                                           │
└───────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Redshift::Cluster&quot; executed in 4s, 98 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Redshift::Cluster from aws                                                      │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: redshift-cluster-1                                                          │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ClusterIdentifier: redshift-cluster-1                                           │
│   NodeType: dc2.large                                                             │
│   ClusterStatus: available                                                        │
│   ClusterAvailabilityStatus: Available                                            │
│   MasterUsername: awsuser                                                         │
│   DBName: dev                                                                     │
│   Endpoint:                                                                       │
│     Address: redshift-cluster-1.ck96afkwnpca.us-east-1.redshift.amazonaws.com     │
│     Port: 5439                                                                    │
│   ClusterCreateTime: 2022-10-10T19:42:10.383Z                                     │
│   AutomatedSnapshotRetentionPeriod: 1                                             │
│   ManualSnapshotRetentionPeriod: -1                                               │
│   ClusterSecurityGroups: []                                                       │
│   VpcSecurityGroups:                                                              │
│     - VpcSecurityGroupId: sg-0ff054653b90879a7                                    │
│       Status: active                                                              │
│   ClusterParameterGroups:                                                         │
│     - ParameterGroupName: default.redshift-1.0                                    │
│       ParameterApplyStatus: in-sync                                               │
│   ClusterSubnetGroupName: cluster-subnet-group-1                                  │
│   VpcId: vpc-0d760bcfee953174e                                                    │
│   AvailabilityZone: us-east-1a                                                    │
│   PreferredMaintenanceWindow: wed:04:30-wed:05:00                                 │
│   PendingModifiedValues:                                                          │
│   ClusterVersion: 1.0                                                             │
│   AllowVersionUpgrade: true                                                       │
│   NumberOfNodes: 2                                                                │
│   PubliclyAccessible: false                                                       │
│   Encrypted: false                                                                │
│   ClusterPublicKey: ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCgevle0Nu2lIbPdSNJPi7i… │
│                                                                                   │
│   ClusterNodes:                                                                   │
│     - NodeRole: LEADER                                                            │
│       PrivateIPAddress: 10.0.141.9                                                │
│     - NodeRole: COMPUTE-0                                                         │
│       PrivateIPAddress: 10.0.142.229                                              │
│     - NodeRole: COMPUTE-1                                                         │
│       PrivateIPAddress: 10.0.133.48                                               │
│   ClusterRevisionNumber: 41881                                                    │
│   Tags:                                                                           │
│     - Key: gc-created-by-provider                                                 │
│       Value: aws                                                                  │
│     - Key: gc-managed-by                                                          │
│       Value: grucloud                                                             │
│     - Key: gc-project-name                                                        │
│       Value: redshift-simple                                                      │
│     - Key: gc-stage                                                               │
│       Value: dev                                                                  │
│     - Key: Name                                                                   │
│       Value: redshift-cluster-1                                                   │
│   EnhancedVpcRouting: true                                                        │
│   IamRoles: []                                                                    │
│   MaintenanceTrackName: current                                                   │
│   ElasticResizeNumberOfNodeOptions: [4]                                           │
│   DeferredMaintenanceWindows: []                                                  │
│   NextMaintenanceWindowStartTime: 2022-10-12T04:30:00.000Z                        │
│   AvailabilityZoneRelocationStatus: disabled                                      │
│   ClusterNamespaceArn: arn:aws:redshift:us-east-1:840541460064:namespace:70d80ac… │
│   AquaConfiguration:                                                              │
│     AquaStatus: disabled                                                          │
│     AquaConfigurationStatus: auto                                                 │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├───────────────────┬──────────────────────────────────────────────────────────────┤
│ Redshift::Cluster │ redshift-cluster-1                                           │
└───────────────────┴──────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Redshift::Cluster" executed in 4s, 98 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

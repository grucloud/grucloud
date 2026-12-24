// docs/Providers/AWS/resources/Redshift/ClusterSubnetGroup.md
var frontmatter = {
	"id": "ClusterSubnetGroup",
	"title": "Cluster Subnet Group"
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="cluster-subnet-group">Cluster Subnet Group</h1>
<p>Manages a <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html">Redshift Cluster Subnet Group</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClusterSubnetGroup&quot;,
    group: &quot;Redshift&quot;,
    properties: ({}) => ({
      ClusterSubnetGroupName: &quot;cluster-subnet-group-1&quot;,
      Description: &quot;cluster-subnet-group-1&quot;,
    }),
    dependencies: ({ config }) => ({
      subnets: [
        \`vpc::subnet-private1-\${config.region}a\`,
        \`vpc::subnet-private2-\${config.region}b\`,
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClusterSubnetGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Redshift"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ClusterSubnetGroupName</span>: <span class="hljs-string">"cluster-subnet-group-1"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"cluster-subnet-group-1"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [
        <span class="hljs-string">\`vpc::subnet-private1-<span class="hljs-subst">\${config.region}</span>a\`</span>,
        <span class="hljs-string">\`vpc::subnet-private2-<span class="hljs-subst">\${config.region}</span>b\`</span>,
      ],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-redshift/interfaces/createclustersubnetgroupcommandinput.html">CreateClusterSubnetGroupCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">Redshift Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ClusterSubnetGroup
" style="position: relative;">gc l -t ClusterSubnetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Redshift::ClusterSubnetGroup from aws                                           │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: cluster-subnet-group-1                                                      │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ClusterSubnetGroupName: cluster-subnet-group-1                                  │
│   Description: cluster-subnet-group-1                                             │
│   VpcId: vpc-0d760bcfee953174e                                                    │
│   SubnetGroupStatus: Complete                                                     │
│   Subnets:                                                                        │
│     - SubnetIdentifier: subnet-0e9bc4ac2c7ea6e7a                                  │
│       SubnetAvailabilityZone:                                                     │
│         Name: us-east-1b                                                          │
│       SubnetStatus: Active                                                        │
│     - SubnetIdentifier: subnet-0c58020a74fe0b938                                  │
│       SubnetAvailabilityZone:                                                     │
│         Name: us-east-1a                                                          │
│       SubnetStatus: Active                                                        │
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
│       Value: cluster-subnet-group-1                                               │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├──────────────────────────────┬───────────────────────────────────────────────────┤
│ Redshift::ClusterSubnetGroup │ cluster-subnet-group-1                            │
└──────────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t ClusterSubnetGroup&quot; executed in 3s, 98 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────┐
│ 1 Redshift::ClusterSubnetGroup from aws                                           │
├───────────────────────────────────────────────────────────────────────────────────┤
│ name: cluster-subnet-group-1                                                      │
│ managedByUs: Yes                                                                  │
│ live:                                                                             │
│   ClusterSubnetGroupName: cluster-subnet-group-1                                  │
│   Description: cluster-subnet-group-1                                             │
│   VpcId: vpc-0d760bcfee953174e                                                    │
│   SubnetGroupStatus: Complete                                                     │
│   Subnets:                                                                        │
│     - SubnetIdentifier: subnet-0e9bc4ac2c7ea6e7a                                  │
│       SubnetAvailabilityZone:                                                     │
│         Name: us-east-1b                                                          │
│       SubnetStatus: Active                                                        │
│     - SubnetIdentifier: subnet-0c58020a74fe0b938                                  │
│       SubnetAvailabilityZone:                                                     │
│         Name: us-east-1a                                                          │
│       SubnetStatus: Active                                                        │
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
│       Value: cluster-subnet-group-1                                               │
│                                                                                   │
└───────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
├──────────────────────────────┬───────────────────────────────────────────────────┤
│ Redshift::ClusterSubnetGroup │ cluster-subnet-group-1                            │
└──────────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t ClusterSubnetGroup" executed in 3s, 98 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

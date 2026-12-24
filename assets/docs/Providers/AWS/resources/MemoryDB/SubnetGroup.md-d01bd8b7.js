// docs/Providers/AWS/resources/MemoryDB/SubnetGroup.md
var frontmatter = {
	"id": "SubnetGroup",
	"title": "SubnetGroup"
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
var contentHtml = `<h1 id="subnet-group">SubnetGroup</h1>
<p>Manages a <a href="https://console.aws.amazon.com/memorydb/home?#/subnet-groups">MemoryDB Parameter Group</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SubnetGroup&quot;,
    group: &quot;MemoryDB&quot;,
    properties: ({}) => ({
      Name: &quot;subnet-group&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SubnetGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"MemoryDB"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"subnet-group"</span>,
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
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/MemoryDB/memorydb-simple">memorydb simple</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-memorydb/interfaces/createparametergroupcommandinput.html">CreateSubnetGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Cluster.md">MemoryDB Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t MemoryDB::SubnetGroup
" style="position: relative;">gc l -t MemoryDB::SubnetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 MemoryDB::SubnetGroup from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: subnet-group                                                       │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:subnetgroup/subnet-group  │
│   Name: subnet-group                                                     │
│   Subnets:                                                               │
│     - AvailabilityZone:                                                  │
│         Name: us-east-1b                                                 │
│       Identifier: subnet-081fb38b21bf7a0b9                               │
│     - AvailabilityZone:                                                  │
│         Name: us-east-1a                                                 │
│       Identifier: subnet-07ef46c6dd78c2ebd                               │
│   VpcId: vpc-043cc512c461b8a0b                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: subnet-group                                                │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ MemoryDB::SubnetGroup │ subnet-group                                    │
└───────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t MemoryDB::SubnetGroup&quot; executed in 3s, 100 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 MemoryDB::SubnetGroup from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: subnet-group                                                       │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ARN: arn:aws:memorydb:us-east-1:840541460064:subnetgroup/subnet-group  │
│   Name: subnet-group                                                     │
│   Subnets:                                                               │
│     - AvailabilityZone:                                                  │
│         Name: us-east-1b                                                 │
│       Identifier: subnet-081fb38b21bf7a0b9                               │
│     - AvailabilityZone:                                                  │
│         Name: us-east-1a                                                 │
│       Identifier: subnet-07ef46c6dd78c2ebd                               │
│   VpcId: vpc-043cc512c461b8a0b                                           │
│   Tags:                                                                  │
│     - Key: gc-created-by-provider                                        │
│       Value: aws                                                         │
│     - Key: gc-managed-by                                                 │
│       Value: grucloud                                                    │
│     - Key: gc-project-name                                               │
│       Value: memorydb-simple                                             │
│     - Key: gc-stage                                                      │
│       Value: dev                                                         │
│     - Key: Name                                                          │
│       Value: subnet-group                                                │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ MemoryDB::SubnetGroup │ subnet-group                                    │
└───────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t MemoryDB::SubnetGroup" executed in 3s, 100 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/RDS/DBSubnetGroup.md
var frontmatter = {
	"id": "DBSubnetGroup",
	"title": "DB Subnet Group"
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
var contentHtml = `<h1 id="db-subnet-group">DB Subnet Group</h1>
<p>Manages a <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html">DB Subnet Group</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DBSubnetGroup&quot;,
    group: &quot;RDS&quot;,
    properties: ({}) => ({
      DBSubnetGroupName: &quot;subnet-group-postgres&quot;,
      DBSubnetGroupDescription: &quot;db subnet group&quot;,
    }),
    dependencies: () => ({
      subnets: [&quot;subnet-1&quot;, &quot;subnet-2&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DBSubnetGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RDS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DBSubnetGroupName</span>: <span class="hljs-string">"subnet-group-postgres"</span>,
      <span class="hljs-title class_">DBSubnetGroupDescription</span>: <span class="hljs-string">"db subnet group"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"subnet-1"</span>, <span class="hljs-string">"subnet-2"</span>],
    }),
  },
];
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/aurora-v2">aurora-v2</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/postgres">postgres</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/RDS/postgres-stateless">stateless postgres</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/apigw-http-api-lambda-rds-proxy">apigw-http-api-lambda-rds-proxy</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/auroraserverless-secretsmanager">auroraserverless-secretsmanager</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">fargate-aurora-serverless-cdk</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RDS.html#createDBSubnetGroup-property">properties list</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./DBCluster.md">DB Cluster</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t DBSubnetGroup
" style="position: relative;">gc l -t DBSubnetGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBSubnetGroup from aws                                          │
├────────────────────────────────────────────────────────────────────────┤
│ name: subnet-group-postgres                                            │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DBSubnetGroupName: subnet-group-postgres                             │
│   DBSubnetGroupDescription: db subnet group                            │
│   VpcId: vpc-0d5b0c96f249946d7                                         │
│   SubnetGroupStatus: Complete                                          │
│   Subnets:                                                             │
│     - SubnetIdentifier: subnet-0ffb0ef569d4a8716                       │
│       SubnetAvailabilityZone:                                          │
│         Name: us-east-1a                                               │
│       SubnetOutpost:                                                   │
│       SubnetStatus: Active                                             │
│     - SubnetIdentifier: subnet-0fa8cee733fa0d508                       │
│       SubnetAvailabilityZone:                                          │
│         Name: us-east-1b                                               │
│       SubnetOutpost:                                                   │
│       SubnetStatus: Active                                             │
│   DBSubnetGroupArn: arn:aws:rds:us-east-1:840541460064:subgrp:subnet-… │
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
│       Value: subnet-group-postgres                                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────┬──────────────────────────────────────────────────┤
│ RDS::DBSubnetGroup │ subnet-group-postgres                            │
└────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t DBSubnetGroup&quot; executed in 4s, 216 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────┐
│ 1 RDS::DBSubnetGroup from aws                                          │
├────────────────────────────────────────────────────────────────────────┤
│ name: subnet-group-postgres                                            │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DBSubnetGroupName: subnet-group-postgres                             │
│   DBSubnetGroupDescription: db subnet group                            │
│   VpcId: vpc-0d5b0c96f249946d7                                         │
│   SubnetGroupStatus: Complete                                          │
│   Subnets:                                                             │
│     - SubnetIdentifier: subnet-0ffb0ef569d4a8716                       │
│       SubnetAvailabilityZone:                                          │
│         Name: us-east-1a                                               │
│       SubnetOutpost:                                                   │
│       SubnetStatus: Active                                             │
│     - SubnetIdentifier: subnet-0fa8cee733fa0d508                       │
│       SubnetAvailabilityZone:                                          │
│         Name: us-east-1b                                               │
│       SubnetOutpost:                                                   │
│       SubnetStatus: Active                                             │
│   DBSubnetGroupArn: arn:aws:rds:us-east-1:840541460064:subgrp:subnet-… │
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
│       Value: subnet-group-postgres                                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├────────────────────┬──────────────────────────────────────────────────┤
│ RDS::DBSubnetGroup │ subnet-group-postgres                            │
└────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t DBSubnetGroup" executed in 4s, 216 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

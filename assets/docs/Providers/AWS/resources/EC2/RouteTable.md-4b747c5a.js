// docs/Providers/AWS/resources/EC2/RouteTable.md
var frontmatter = {
	"id": "RouteTable",
	"title": "Route Table"
};
var toc = { "children": [
	{
		"value": "Code",
		"id": "code",
		"level": 2,
		"children": [{
			"value": "Route Table associated with a subnet",
			"id": "route-table-associated-with-a-subnet",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Examples",
		"id": "examples",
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
var contentHtml = `<h1 id="route-table">Route Table</h1>
<p>Provides a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html">Route Table</a></p>
<h2 id="code">Code</h2>
<h3 id="route-table-associated-with-a-subnet">Route Table associated with a subnet</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RouteTable&quot;,
    group: &quot;EC2&quot;,
    name: &quot;route-table&quot;,
    dependencies: () => ({
      vpc: &quot;vpc-ec2-example&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RouteTable"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"route-table"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-ec2-example"</span>,
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createroutetablecommandinput.html">CreateRouteTableCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Vpc">Vpc</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./RouteTableAssociation.md">RouteTableAssociation</a></li>
<li><a href="./Route.md">Route</a></li>
<li><a href="./VpnGatewayRoutePropagation.md">VpnGatewayRoutePropagation</a></li>
</ul>
<h2 id="list">List</h2>
<p>List only the route tables with the <em>RouteTable</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t RouteTable
" style="position: relative;">gc l -t RouteTable
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::RouteTable from aws                                                                   │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::rt-default                                                                │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: true                                                                             │
│       RouteTableAssociationId: rtbassoc-0c932e7d                                             │
│       RouteTableId: rtb-19753867                                                             │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-19753867                                                                 │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 172.31.0.0/16                                                    │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│   Tags: []                                                                                   │
│   VpcId: vpc-faff3987                                                                        │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table                                                           │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: false                                                                            │
│       RouteTableAssociationId: rtbassoc-0ff919801ac7d1f22                                    │
│       RouteTableId: rtb-0bc05587c5359f095                                                    │
│       SubnetId: subnet-0e92eb3bc07c60d8c                                                     │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 10.1.0.0/16                                                      │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│     - DestinationCidrBlock: 0.0.0.0/0                                                        │
│       GatewayId: igw-0e01961b98c435457                                                       │
│       Origin: CreateRoute                                                                    │
│       State: active                                                                          │
│   Tags:                                                                                      │
│     - Key: gc-created-by-provider                                                            │
│       Value: aws                                                                             │
│     - Key: gc-managed-by                                                                     │
│       Value: grucloud                                                                        │
│     - Key: gc-project-name                                                                   │
│       Value: @grucloud/example-aws-ec2-vpc                                                   │
│     - Key: gc-stage                                                                          │
│       Value: dev                                                                             │
│     - Key: Name                                                                              │
│       Value: route-table                                                                     │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::rt-default                                                            │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: true                                                                             │
│       RouteTableAssociationId: rtbassoc-0bd8b4d9778bc08d7                                    │
│       RouteTableId: rtb-02a7e5c87183aec23                                                    │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-02a7e5c87183aec23                                                        │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 10.1.0.0/16                                                      │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│   Tags: []                                                                                   │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├─────────────────┬───────────────────────────────────────────────────────────────────────────┤
│ EC2::RouteTable │ vpc-default::rt-default                                                   │
│                 │ vpc-ec2-example::route-table                                              │
│                 │ vpc-ec2-example::rt-default                                               │
└─────────────────┴───────────────────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::RouteTable&quot; executed in 5s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::RouteTable from aws                                                                   │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::rt-default                                                                │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: true                                                                             │
│       RouteTableAssociationId: rtbassoc-0c932e7d                                             │
│       RouteTableId: rtb-19753867                                                             │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-19753867                                                                 │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 172.31.0.0/16                                                    │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│   Tags: []                                                                                   │
│   VpcId: vpc-faff3987                                                                        │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table                                                           │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: false                                                                            │
│       RouteTableAssociationId: rtbassoc-0ff919801ac7d1f22                                    │
│       RouteTableId: rtb-0bc05587c5359f095                                                    │
│       SubnetId: subnet-0e92eb3bc07c60d8c                                                     │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 10.1.0.0/16                                                      │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│     - DestinationCidrBlock: 0.0.0.0/0                                                        │
│       GatewayId: igw-0e01961b98c435457                                                       │
│       Origin: CreateRoute                                                                    │
│       State: active                                                                          │
│   Tags:                                                                                      │
│     - Key: gc-created-by-provider                                                            │
│       Value: aws                                                                             │
│     - Key: gc-managed-by                                                                     │
│       Value: grucloud                                                                        │
│     - Key: gc-project-name                                                                   │
│       Value: @grucloud/example-aws-ec2-vpc                                                   │
│     - Key: gc-stage                                                                          │
│       Value: dev                                                                             │
│     - Key: Name                                                                              │
│       Value: route-table                                                                     │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::rt-default                                                            │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   Associations:                                                                              │
│     - Main: true                                                                             │
│       RouteTableAssociationId: rtbassoc-0bd8b4d9778bc08d7                                    │
│       RouteTableId: rtb-02a7e5c87183aec23                                                    │
│       AssociationState:                                                                      │
│         State: associated                                                                    │
│   PropagatingVgws: []                                                                        │
│   RouteTableId: rtb-02a7e5c87183aec23                                                        │
│   Routes:                                                                                    │
│     - DestinationCidrBlock: 10.1.0.0/16                                                      │
│       GatewayId: local                                                                       │
│       Origin: CreateRouteTable                                                               │
│       State: active                                                                          │
│   Tags: []                                                                                   │
│   VpcId: vpc-0dcfae98aa5bd7705                                                               │
│   OwnerId: 840541460064                                                                      │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├─────────────────┬───────────────────────────────────────────────────────────────────────────┤
│ EC2::RouteTable │ vpc-default::rt-default                                                   │
│                 │ vpc-ec2-example::route-table                                              │
│                 │ vpc-ec2-example::rt-default                                               │
└─────────────────┴───────────────────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t EC2::RouteTable" executed in 5s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

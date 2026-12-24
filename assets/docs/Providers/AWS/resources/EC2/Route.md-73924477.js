// docs/Providers/AWS/resources/EC2/Route.md
var frontmatter = {
	"id": "Route",
	"title": "Route"
};
var toc = { "children": [
	{
		"value": "Example code",
		"id": "example-code",
		"level": 2,
		"children": [
			{
				"value": "Attach a route to an internet gateway",
				"id": "attach-a-route-to-an-internet-gateway",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a route to a NAT gateway",
				"id": "attach-a-route-to-a-nat-gateway",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a route to a VPC Endpoint",
				"id": "attach-a-route-to-a-vpc-endpoint",
				"level": 3,
				"children": []
			},
			{
				"value": "Use a prefix list",
				"id": "use-a-prefix-list",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a route to an EC2 Instance",
				"id": "attach-a-route-to-an-ec-2-instance",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a route to a VPC Peering Connection",
				"id": "attach-a-route-to-a-vpc-peering-connection",
				"level": 3,
				"children": []
			},
			{
				"value": "Attach a route to a VPN Gateway",
				"id": "attach-a-route-to-a-vpn-gateway",
				"level": 3,
				"children": []
			}
		]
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="route">Route</h1>
<p>Create a route and associate it to an internet gateway or NAT gateway.</p>
<h2 id="example-code">Example code</h2>
<h3 id="attach-a-route-to-an-internet-gateway">Attach a route to an internet gateway</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;0.0.0.0/0&quot;,
    }),
    dependencies: () => ({
      routeTable: &quot;route-table&quot;,
      ig: &quot;ig&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"route-table"</span>,
      <span class="hljs-attr">ig</span>: <span class="hljs-string">"ig"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-route-to-a-nat-gateway">Attach a route to a NAT gateway</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;0.0.0.0/0&quot;,
    }),
    dependencies: () => ({
      routeTable: &quot;PrivateRouteTableUSEAST1D&quot;,
      natGateway: &quot;NATGateway&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"PrivateRouteTableUSEAST1D"</span>,
      <span class="hljs-attr">natGateway</span>: <span class="hljs-string">"NATGateway"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-route-to-a-vpc-endpoint">Attach a route to a VPC Endpoint</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    dependencies: () => ({
      routeTable: &quot;project-vpc-endpoint-rtb-private1-us-east-1a&quot;,
      vpcEndpoint: &quot;project-vpc-endpoint-vpce-s3&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"project-vpc-endpoint-rtb-private1-us-east-1a"</span>,
      <span class="hljs-attr">vpcEndpoint</span>: <span class="hljs-string">"project-vpc-endpoint-vpce-s3"</span>,
    }),
  },
];
</code></pre>
<h3 id="use-a-prefix-list">Use a prefix list</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      routeTable: &quot;vpc-default::rt-default&quot;,
      ig: &quot;ig-default&quot;,
      prefixList: &quot;my-prefix&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"vpc-default::rt-default"</span>,
      <span class="hljs-attr">ig</span>: <span class="hljs-string">"ig-default"</span>,
      <span class="hljs-attr">prefixList</span>: <span class="hljs-string">"my-prefix"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-route-to-an-ec-2-instance">Attach a route to an EC2 Instance</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;0.0.0.0/0&quot;,
    }),
    dependencies: ({}) => ({
      routeTable: &quot;vpc-default::rt-default&quot;,
      ec2Instance: &quot;my-instance&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"vpc-default::rt-default"</span>,
      <span class="hljs-attr">ec2Instance</span>: <span class="hljs-string">"my-instance"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-route-to-a-vpc-peering-connection">Attach a route to a VPC Peering Connection</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;10.0.0.0/16&quot;,
    }),
    dependencies: ({}) => ({
      routeTable: &quot;vpc-peer::rt-default&quot;,
      vpcPeeringConnection: &quot;vpc-peering::my-vpc::vpc-peer&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"vpc-peer::rt-default"</span>,
      <span class="hljs-attr">vpcPeeringConnection</span>: <span class="hljs-string">"vpc-peering::my-vpc::vpc-peer"</span>,
    }),
  },
];
</code></pre>
<h3 id="attach-a-route-to-a-vpn-gateway">Attach a route to a VPN Gateway</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;192.168.0.0/16&quot;,
    }),
    dependencies: ({}) => ({
      routeTable: &quot;vpc-vpn::my-rt&quot;,
      vpnGateway: &quot;vpw&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"192.168.0.0/16"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"vpc-vpn::my-rt"</span>,
      <span class="hljs-attr">vpnGateway</span>: <span class="hljs-string">"vpw"</span>,
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Vpc/vpc-endpoint">vpc endpoint</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway">transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/egress-only-internet-gateway">egress-only-internet-gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/RouteTable/route-to-instance">route to instance</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/RouteTable/route-prefix-list">route with prefix list</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Vpc/vpc-peering">route to a vpc peering connection</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/site2site">route to a vpn gateway</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createroutecommandinput.html">CreateRouteCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./EgressOnlyInternetGateway.md">EC2 Egress Only Internet Gateway</a></li>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="./InternetGateway.md">EC2 Internet Gateway</a></li>
<li><a href="./ManagedPrefixList.md">EC2 Managed Prefix List</a></li>
<li><a href="./NatGateway.md">EC2 Nat Gateway</a></li>
<li><a href="./RouteTable.md">EC2 Route Table</a></li>
<li><a href="./TransitGateway.md">EC2 Transit Gateway</a></li>
<li><a href="./VpcEndpoint.md">EC2 Vpc Endpoint</a></li>
<li><a href="./VpnGateway.md">EC2 Vpn Gateway</a></li>
<li><a href="../NetworkManager/CoreNetwork.md">NetworkManager CoreNetwork</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::Route
" style="position: relative;">gc l -t EC2::Route
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 13/13
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::Route from aws                                                                        │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::rt-default::local::172.31.0.0/16                                          │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationCidrBlock: 172.31.0.0/16                                                        │
│   GatewayId: local                                                                           │
│   Origin: CreateRouteTable                                                                   │
│   State: active                                                                              │
│   RouteTableId: rtb-19753867                                                                 │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table::igw::0.0.0.0/0                                           │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   DestinationCidrBlock: 0.0.0.0/0                                                            │
│   GatewayId: igw-0e01961b98c435457                                                           │
│   Origin: CreateRoute                                                                        │
│   State: active                                                                              │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table::local::10.1.0.0/16                                       │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationCidrBlock: 10.1.0.0/16                                                          │
│   GatewayId: local                                                                           │
│   Origin: CreateRouteTable                                                                   │
│   State: active                                                                              │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 13/13
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 4 EC2::Route from aws                                                                        │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default::rt-default::local::172.31.0.0/16                                          │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationCidrBlock: 172.31.0.0/16                                                        │
│   GatewayId: local                                                                           │
│   Origin: CreateRouteTable                                                                   │
│   State: active                                                                              │
│   RouteTableId: rtb-19753867                                                                 │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table::igw::0.0.0.0/0                                           │
│ managedByUs: Yes                                                                             │
│ live:                                                                                        │
│   DestinationCidrBlock: 0.0.0.0/0                                                            │
│   GatewayId: igw-0e01961b98c435457                                                           │
│   Origin: CreateRoute                                                                        │
│   State: active                                                                              │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-ec2-example::route-table::local::10.1.0.0/16                                       │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   DestinationCidrBlock: 10.1.0.0/16                                                          │
│   GatewayId: local                                                                           │
│   Origin: CreateRouteTable                                                                   │
│   State: active                                                                              │
│   RouteTableId: rtb-0bc05587c5359f095                                                        │
│                                                                                              │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

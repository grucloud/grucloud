// docs/Providers/AWS/resources/EC2/TransitGatewayRoute.md
var frontmatter = {
	"id": "TransitGatewayRoute",
	"title": "Transit Gateway Route"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="transit-gateway-route">Transit Gateway Route</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#TransitGatewayRouteTables:">Transit Gateway Route</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayRoute&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;0.0.0.0/0&quot;,
    }),
    dependencies: ({}) => ({
      transitGatewayRouteTable: &quot;tgw-rtb-transit-gateway-default&quot;,
      transitGatewayVpcAttachment: &quot;tgw-attachment&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayRoute"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"0.0.0.0/0"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">transitGatewayRouteTable</span>: <span class="hljs-string">"tgw-rtb-transit-gateway-default"</span>,
      <span class="hljs-attr">transitGatewayVpcAttachment</span>: <span class="hljs-string">"tgw-attachment"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway">transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewayroutecommandinput.html">CreateTransitGatewayRouteCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGatewayVpcAttachment.md">TransitGatewayVpcAttachment</a></li>
<li><a href="./TransitGatewayRouteTable.md">TransitGatewayRouteTable</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayRoute
" style="position: relative;">gc l -t EC2::TransitGatewayRoute
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayRoute from aws                               │
├───────────────────────────────────────────────────────────────────┤
│ name: tgw-route::tgw-attachment::tgw-rtb--default::0.0.0.0/0      │
│ managedByUs: NO                                                   │
│ live:                                                             │
│   DestinationCidrBlock: 0.0.0.0/0                                 │
│   State: active                                                   │
│   TransitGatewayRouteTableId: tgw-rtb-01e2e0a273b7d2ac3           │
│   TransitGatewayAttachmentId: tgw-attach-02d27b501d16b7c68        │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayRoute from aws                               │
├───────────────────────────────────────────────────────────────────┤
│ name: tgw-route::tgw-attachment::tgw-rtb--default::0.0.0.0/0      │
│ managedByUs: NO                                                   │
│ live:                                                             │
│   DestinationCidrBlock: 0.0.0.0/0                                 │
│   State: active                                                   │
│   TransitGatewayRouteTableId: tgw-rtb-01e2e0a273b7d2ac3           │
│   TransitGatewayAttachmentId: tgw-attach-02d27b501d16b7c68        │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

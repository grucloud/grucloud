// docs/Providers/AWS/resources/EC2/TransitGatewayRouteTablePropagation.md
var frontmatter = {
	"id": "TransitGatewayRouteTablePropagation",
	"title": "Transit Gateway Route Table Propagation"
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
var contentHtml = `<h1 id="transit-gateway-route-table-propagation">Transit Gateway Route Table Propagation</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#TransitGatewayRouteTables:">Transit Gateway Route Table Propagation</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayRouteTablePropagation&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      transitGatewayRouteTable: &quot;tgw-rtb-transit-gateway-default&quot;,
      transitGatewayVpcAttachment: &quot;tgw-attachment&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayRouteTablePropagation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/enabletransitgatewayroutetablepropagationcommandinput.html">EnableTransitGatewayRouteTablePropagationCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGatewayRouteTable.md">TransitGatewayRouteTable</a></li>
<li><a href="./TransitGatewayVpcAttachment.md">TransitGatewayVpcAttachment</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayRouteTablePropagation
" style="position: relative;">gc l -t EC2::TransitGatewayRouteTablePropagation
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayRouteTablePropagation from aws                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-rtb-propagation::tgw-rtb--default::tgw-attachment                           │
│ managedByUs: NO                                                                       │
│ live:                                                                                 │
│   TransitGatewayAttachmentId: tgw-attach-0865ac1d33efd76d4                            │
│   ResourceId: vpc-faff3987                                                            │
│   ResourceType: vpc                                                                   │
│   State: enabled                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-0fa5835e5b05a23a7                               │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────────────────────┬───────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTablePropagation │ tgw-rtb-propagation::tgw-rtb--default::t… │
└──────────────────────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::TransitGatewayRouteTablePropagation&quot; executed in 8s, 178 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayRouteTablePropagation from aws                                   │
├───────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-rtb-propagation::tgw-rtb--default::tgw-attachment                           │
│ managedByUs: NO                                                                       │
│ live:                                                                                 │
│   TransitGatewayAttachmentId: tgw-attach-0865ac1d33efd76d4                            │
│   ResourceId: vpc-faff3987                                                            │
│   ResourceType: vpc                                                                   │
│   State: enabled                                                                      │
│   TransitGatewayRouteTableId: tgw-rtb-0fa5835e5b05a23a7                               │
│                                                                                       │
└───────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                  │
├──────────────────────────────────────────┬───────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTablePropagation │ tgw-rtb-propagation::tgw-rtb--default::t… │
└──────────────────────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::TransitGatewayRouteTablePropagation" executed in 8s, 178 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

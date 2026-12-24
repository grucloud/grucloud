// docs/Providers/AWS/resources/EC2/TransitGatewayRouteTableAssociation.md
var frontmatter = {
	"id": "TransitGatewayRouteTableAssociation",
	"title": "Transit Gateway Route Table Association"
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
var contentHtml = `<h1 id="transit-gateway-route-table-association">Transit Gateway Route Table Association</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#TransitGatewayRouteTables:">Transit Gateway Route Table Association</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayRouteTableAssociation&quot;,
    group: &quot;EC2&quot;,
    dependencies: () => ({
      transitGatewayVpcAttachment: &quot;tgw-attachment&quot;,
      transitGatewayRouteTable: &quot;tgw-rtb-transit-gateway-default&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayRouteTableAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">transitGatewayVpcAttachment</span>: <span class="hljs-string">"tgw-attachment"</span>,
      <span class="hljs-attr">transitGatewayRouteTable</span>: <span class="hljs-string">"tgw-rtb-transit-gateway-default"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewayroutetablecommandinput.html">CreateTransitGatewayRouteTableCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGatewayVpcAttachment.md">TransitGatewayVpcAttachment</a></li>
<li><a href="./TransitGatewayRouteTable.md">TransitGatewayRouteTable</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayRouteTableAssociation
" style="position: relative;">gc l -t EC2::TransitGatewayRouteTableAssociation
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::TransitGatewayRouteTableAssociation from aws                                      │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc-attachment::Inspection_VPC_Route_Table                              │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-09e9dab7e54d8b064                               │
│   TransitGatewayRouteTableId: tgw-rtb-0b8c3178242478505                                  │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-1-attachment::Spoke_VPC_Route_Table                                      │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-0c7311fbcb6e59751                               │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                                  │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-2-attachment::Spoke_VPC_Route_Table                                      │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-07bc0fede2f8ba00f                               │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                                  │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────────────────┬──────────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTableAssociation │ inspection-vpc-attachment::Inspection_VPC_R… │
│                                          │ spoke-vpc-1-attachment::Spoke_VPC_Route_Tab… │
│                                          │ spoke-vpc-2-attachment::Spoke_VPC_Route_Tab… │
└──────────────────────────────────────────┴──────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t EC2::TransitGatewayRouteTableAssociation&quot; executed in 6s, 165 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::TransitGatewayRouteTableAssociation from aws                                      │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc-attachment::Inspection_VPC_Route_Table                              │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-09e9dab7e54d8b064                               │
│   TransitGatewayRouteTableId: tgw-rtb-0b8c3178242478505                                  │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-1-attachment::Spoke_VPC_Route_Table                                      │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-0c7311fbcb6e59751                               │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                                  │
│                                                                                          │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-2-attachment::Spoke_VPC_Route_Table                                      │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-07bc0fede2f8ba00f                               │
│   TransitGatewayRouteTableId: tgw-rtb-00c4b3773b8d82089                                  │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                     │
├──────────────────────────────────────────┬──────────────────────────────────────────────┤
│ EC2::TransitGatewayRouteTableAssociation │ inspection-vpc-attachment::Inspection_VPC_R… │
│                                          │ spoke-vpc-1-attachment::Spoke_VPC_Route_Tab… │
│                                          │ spoke-vpc-2-attachment::Spoke_VPC_Route_Tab… │
└──────────────────────────────────────────┴──────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t EC2::TransitGatewayRouteTableAssociation" executed in 6s, 165 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/EC2/TransitGateway.md
var frontmatter = {
	"id": "TransitGateway",
	"title": "Transit Gateway"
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
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="transit-gateway">Transit Gateway</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#TransitGateways:">Transit Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;transit-gateway&quot;,
    properties: ({}) => ({
      Description: &quot;&quot;,
      Options: {
        AmazonSideAsn: 64512,
        AutoAcceptSharedAttachments: &quot;disable&quot;,
        DefaultRouteTableAssociation: &quot;enable&quot;,
        DefaultRouteTablePropagation: &quot;enable&quot;,
        VpnEcmpSupport: &quot;enable&quot;,
        DnsSupport: &quot;enable&quot;,
        MulticastSupport: &quot;disable&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"transit-gateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">Options</span>: {
        <span class="hljs-title class_">AmazonSideAsn</span>: <span class="hljs-number">64512</span>,
        <span class="hljs-title class_">AutoAcceptSharedAttachments</span>: <span class="hljs-string">"disable"</span>,
        <span class="hljs-title class_">DefaultRouteTableAssociation</span>: <span class="hljs-string">"enable"</span>,
        <span class="hljs-title class_">DefaultRouteTablePropagation</span>: <span class="hljs-string">"enable"</span>,
        <span class="hljs-title class_">VpnEcmpSupport</span>: <span class="hljs-string">"enable"</span>,
        <span class="hljs-title class_">DnsSupport</span>: <span class="hljs-string">"enable"</span>,
        <span class="hljs-title class_">MulticastSupport</span>: <span class="hljs-string">"disable"</span>,
      },
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway">transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway-peering">transit gateway peering</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-tgw">flow logs with transit gateway</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-tgw-vpn">flow logs with transit gateway vpn connection</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/hub-and-spoke-with-inspection-vpc">hub-and-spoke-with-inspection-vpc</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-network-hub-for-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-samples/hub-and-spoke-with-shared-services-vpc-terraform">hub-and-spoke-with-shared-services-vpc-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewaycommandinput.html">CreateTransitGatewayCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./TransitGatewayVpcAttachment.md">EC2 TransitGatewayVpcAttachment</a></li>
<li><a href="./TransitGatewayAttachment.md">EC2 TransitGatewayAttachment</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../NetworkManager/TransitGatewayRegistration.md">NetworkManager TransitGateway Registration</a></li>
<li><a href="../EC2/FlowLogs.md">EC2 Flow Logs</a></li>
<li><a href="../RAM/ResourceAssociation.md">RAM Resource Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGateway
" style="position: relative;">gc l -t EC2::TransitGateway
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGateway from aws                                             │
├────────────────────────────────────────────────────────────────────────────┤
│ name: terraform-transit-gateway                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   TransitGatewayArn: arn:aws:ec2:us-east-1:840541460064:transit-gateway/t… │
│   State: available                                                         │
│   OwnerId: 840541460064                                                    │
│   Description: Transit Gateway                                             │
│   CreationTime: 2022-05-02T13:40:13.000Z                                   │
│   Options:                                                                 │
│     AmazonSideAsn: 64512                                                   │
│     AutoAcceptSharedAttachments: disable                                   │
│     DefaultRouteTableAssociation: disable                                  │
│     DefaultRouteTablePropagation: disable                                  │
│     VpnEcmpSupport: enable                                                 │
│     DnsSupport: enable                                                     │
│     MulticastSupport: disable                                              │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: terraform-transit-gateway                                     │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────────┬─────────────────────────────────────────────────────┤
│ EC2::TransitGateway │ terraform-transit-gateway                           │
└─────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::TransitGateway&quot; executed in 4s, 145 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGateway from aws                                             │
├────────────────────────────────────────────────────────────────────────────┤
│ name: terraform-transit-gateway                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   TransitGatewayArn: arn:aws:ec2:us-east-1:840541460064:transit-gateway/t… │
│   State: available                                                         │
│   OwnerId: 840541460064                                                    │
│   Description: Transit Gateway                                             │
│   CreationTime: 2022-05-02T13:40:13.000Z                                   │
│   Options:                                                                 │
│     AmazonSideAsn: 64512                                                   │
│     AutoAcceptSharedAttachments: disable                                   │
│     DefaultRouteTableAssociation: disable                                  │
│     DefaultRouteTablePropagation: disable                                  │
│     VpnEcmpSupport: enable                                                 │
│     DnsSupport: enable                                                     │
│     MulticastSupport: disable                                              │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: hub-and-spoke-with-inspection-vpc                             │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: terraform-transit-gateway                                     │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├─────────────────────┬─────────────────────────────────────────────────────┤
│ EC2::TransitGateway │ terraform-transit-gateway                           │
└─────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::TransitGateway" executed in 4s, 145 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

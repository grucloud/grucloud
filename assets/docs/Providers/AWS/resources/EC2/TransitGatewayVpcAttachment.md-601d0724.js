// docs/Providers/AWS/resources/EC2/TransitGatewayVpcAttachment.md
var frontmatter = {
	"id": "TransitGatewayVpcAttachment",
	"title": "Transit Gateway Vpc Attachment"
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
var contentHtml = `<h1 id="transit-gateway-vpc-attachment">Transit Gateway Vpc Attachment</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home#TransitGatewayAttachments:">Transit Gateway Vpc Attachment</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayVpcAttachment&quot;,
    group: &quot;EC2&quot;,
    name: &quot;tgw-attachment&quot;,
    properties: ({}) => ({
      Options: {
        DnsSupport: &quot;enable&quot;,
        Ipv6Support: &quot;disable&quot;,
        ApplianceModeSupport: &quot;disable&quot;,
      },
    }),
    dependencies: () => ({
      transitGateway: &quot;transit-gateway&quot;,
      vpc: &quot;vpc-default&quot;,
      subnets: [&quot;subnet-default-a&quot;, &quot;subnet-default-b&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayVpcAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"tgw-attachment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Options</span>: {
        <span class="hljs-title class_">DnsSupport</span>: <span class="hljs-string">"enable"</span>,
        <span class="hljs-title class_">Ipv6Support</span>: <span class="hljs-string">"disable"</span>,
        <span class="hljs-title class_">ApplianceModeSupport</span>: <span class="hljs-string">"disable"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"transit-gateway"</span>,
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-default"</span>,
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"subnet-default-a"</span>, <span class="hljs-string">"subnet-default-b"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewaycommandinput.html">CreateTransitGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
<li><a href="./TransitGateway.md">TransitGateway</a></li>
<li><a href="./Subnet.md">Subnet</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t TransitGatewayVpcAttachment
" style="position: relative;">gc l -t TransitGatewayVpcAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::TransitGatewayVpcAttachment from aws                                │
├────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc-attachment                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-09e9dab7e54d8b064                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-0cff0121f1d6232bc                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - &quot;subnet-0b831f3df83c3390a&quot;                                           │
│     - &quot;subnet-0eb7135c9b4481de0&quot;                                           │
│     - &quot;subnet-06c03c52e4554dc14&quot;                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: inspection-vpc-attachment                                     │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-1-attachment                                               │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-0c7311fbcb6e59751                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-088476e99380a49ac                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - &quot;subnet-0002aa299162984c1&quot;                                           │
│     - &quot;subnet-031cb5fec7ef11569&quot;                                           │
│     - &quot;subnet-0f29155b8f9949b52&quot;                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: spoke-vpc-1-attachment                                        │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-2-attachment                                               │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-07bc0fede2f8ba00f                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-0b961f651f3eb5466                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - &quot;subnet-03abd54ea1f05c3ff&quot;                                           │
│     - &quot;subnet-094de92d30accece5&quot;                                           │
│     - &quot;subnet-06e894560f4bc6e99&quot;                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: spoke-vpc-2-attachment                                        │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────────────────┬────────────────────────────────────────┤
│ EC2::TransitGatewayVpcAttachment │ inspection-vpc-attachment              │
│                                  │ spoke-vpc-1-attachment                 │
│                                  │ spoke-vpc-2-attachment                 │
└──────────────────────────────────┴────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t TransitGatewayVpcAttachment&quot; executed in 4s, 136 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::TransitGatewayVpcAttachment from aws                                │
├────────────────────────────────────────────────────────────────────────────┤
│ name: inspection-vpc-attachment                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-09e9dab7e54d8b064                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-0cff0121f1d6232bc                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - "subnet-0b831f3df83c3390a"                                           │
│     - "subnet-0eb7135c9b4481de0"                                           │
│     - "subnet-06c03c52e4554dc14"                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: inspection-vpc-attachment                                     │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-1-attachment                                               │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-0c7311fbcb6e59751                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-088476e99380a49ac                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - "subnet-0002aa299162984c1"                                           │
│     - "subnet-031cb5fec7ef11569"                                           │
│     - "subnet-0f29155b8f9949b52"                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: spoke-vpc-1-attachment                                        │
│                                                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: spoke-vpc-2-attachment                                               │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   TransitGatewayAttachmentId: tgw-attach-07bc0fede2f8ba00f                 │
│   TransitGatewayId: tgw-0253874e089f68280                                  │
│   VpcId: vpc-0b961f651f3eb5466                                             │
│   VpcOwnerId: 840541460064                                                 │
│   State: available                                                         │
│   SubnetIds:                                                               │
│     - "subnet-03abd54ea1f05c3ff"                                           │
│     - "subnet-094de92d30accece5"                                           │
│     - "subnet-06e894560f4bc6e99"                                           │
│   CreationTime: 2022-05-02T13:42:43.000Z                                   │
│   Options:                                                                 │
│     DnsSupport: enable                                                     │
│     Ipv6Support: disable                                                   │
│     ApplianceModeSupport: disable                                          │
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
│       Value: spoke-vpc-2-attachment                                        │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────────────────┬────────────────────────────────────────┤
│ EC2::TransitGatewayVpcAttachment │ inspection-vpc-attachment              │
│                                  │ spoke-vpc-1-attachment                 │
│                                  │ spoke-vpc-2-attachment                 │
└──────────────────────────────────┴────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t TransitGatewayVpcAttachment" executed in 4s, 136 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/EC2/TransitGatewayPeeringAttachment.md
var frontmatter = {
	"id": "TransitGatewayPeeringAttachment",
	"title": "Transit Gateway Peering Attachment"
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
var contentHtml = `<h1 id="transit-gateway-peering-attachment">Transit Gateway Peering Attachment</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home#TransitGatewayAttachments:">Transit Gateway Peering Attachment</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayPeeringAttachment&quot;,
    group: &quot;EC2&quot;,
    properties: ({ config }) => ({
      RequesterTgwInfo: {
        OwnerId: \`\${config.accountId()}\`,
        Region: config.region,
      },
      AccepterTgwInfo: {
        OwnerId: \`\${config.accountId()}\`,
        Region: config.regionSecondary,
      },
    }),
    dependencies: ({}) => ({
      transitGateway: &quot;tgw-requester&quot;,
      transitGatewayPeer: &quot;tgw-acceptor&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayPeeringAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">RequesterTgwInfo</span>: {
        <span class="hljs-title class_">OwnerId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
        <span class="hljs-title class_">Region</span>: config.<span class="hljs-property">region</span>,
      },
      <span class="hljs-title class_">AccepterTgwInfo</span>: {
        <span class="hljs-title class_">OwnerId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
        <span class="hljs-title class_">Region</span>: config.<span class="hljs-property">regionSecondary</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"tgw-requester"</span>,
      <span class="hljs-attr">transitGatewayPeer</span>: <span class="hljs-string">"tgw-acceptor"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/TransitGateway/transit-gateway-peering">transit gateway peering</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewaypeeringattachmentcommandinput.html">CreateTransitGatewayPeeringAttachmentCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGateway.md">TransitGateway</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayPeeringAttachment
" style="position: relative;">gc l -t EC2::TransitGatewayPeeringAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayPeeringAttachment from aws-primary                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-peering                                                                        │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-010aa03e98b8caa6a                               │
│   RequesterTgwInfo:                                                                      │
│     TransitGatewayId: tgw-08fa443f1d3a417d6                                              │
│     OwnerId: 840541460064                                                                │
│     Region: us-east-1                                                                    │
│   AccepterTgwInfo:                                                                       │
│     TransitGatewayId: tgw-03b5c4df046999016                                              │
│     OwnerId: 840541460064                                                                │
│     Region: us-west-2                                                                    │
│   Status:                                                                                │
│     Code: pending-acceptance                                                             │
│     Message: Pending Acceptance by 840541460064                                          │
│   State: pendingAcceptance                                                               │
│   CreationTime: 2022-08-05T14:31:20.000Z                                                 │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws-primary                                                                 │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: transit-gateway-peering                                                     │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: tgw-peering                                                                 │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


" style="position: relative;">Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayPeeringAttachment from aws-primary                                  │
├──────────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-peering                                                                        │
│ managedByUs: Yes                                                                         │
│ live:                                                                                    │
│   TransitGatewayAttachmentId: tgw-attach-010aa03e98b8caa6a                               │
│   RequesterTgwInfo:                                                                      │
│     TransitGatewayId: tgw-08fa443f1d3a417d6                                              │
│     OwnerId: 840541460064                                                                │
│     Region: us-east-1                                                                    │
│   AccepterTgwInfo:                                                                       │
│     TransitGatewayId: tgw-03b5c4df046999016                                              │
│     OwnerId: 840541460064                                                                │
│     Region: us-west-2                                                                    │
│   Status:                                                                                │
│     Code: pending-acceptance                                                             │
│     Message: Pending Acceptance by 840541460064                                          │
│   State: pendingAcceptance                                                               │
│   CreationTime: 2022-08-05T14:31:20.000Z                                                 │
│   Tags:                                                                                  │
│     - Key: gc-created-by-provider                                                        │
│       Value: aws-primary                                                                 │
│     - Key: gc-managed-by                                                                 │
│       Value: grucloud                                                                    │
│     - Key: gc-project-name                                                               │
│       Value: transit-gateway-peering                                                     │
│     - Key: gc-stage                                                                      │
│       Value: dev                                                                         │
│     - Key: Name                                                                          │
│       Value: tgw-peering                                                                 │
│                                                                                          │
└──────────────────────────────────────────────────────────────────────────────────────────┘


</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

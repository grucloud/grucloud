// docs/Providers/AWS/resources/EC2/TransitGatewayAttachment.md
var frontmatter = {
	"id": "TransitGatewayAttachment",
	"title": "Transit Gateway Attachment"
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
var contentHtml = `<h1 id="transit-gateway-attachment">Transit Gateway Attachment</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home#TransitGatewayAttachments:">Transit Gateway Attachment</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayAttachment&quot;,
    group: &quot;EC2&quot;,
    name: &quot;tgw-attach::tgw::vpn::vpn-connection&quot;,
    readOnly: true,
    properties: ({}) => ({
      ResourceType: &quot;vpn&quot;,
    }),
    dependencies: ({}) => ({
      transitGateway: &quot;tgw&quot;,
      vpnConnection: &quot;vpn-connection&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"tgw-attach::tgw::vpn::vpn-connection"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ResourceType</span>: <span class="hljs-string">"vpn"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"tgw"</span>,
      <span class="hljs-attr">vpnConnection</span>: <span class="hljs-string">"vpn-connection"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-tgw-vpn">flow-logs-tgw-vpn</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createtransitgatewaycommandinput.html">CreateTransitGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./TransitGateway.md">TransitGateway</a></li>
<li><a href="./VpnConnection.md">VpnConnection</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::TransitGatewayAttachment
" style="position: relative;">gc l -t EC2::TransitGatewayAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayAttachment from aws                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-attach::tgw-09547b88bbdb2ac86::vpn::vpn-0b9245694abbd2b12                          │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   TransitGatewayAttachmentId: tgw-attach-05c106d9430c6ee85                                   │
│   TransitGatewayId: tgw-09547b88bbdb2ac86                                                    │
│   TransitGatewayOwnerId: 840541460064                                                        │
│   ResourceOwnerId: 840541460064                                                              │
│   ResourceType: vpn                                                                          │
│   ResourceId: vpn-0b9245694abbd2b12                                                          │
│   State: available                                                                           │
│   Association:                                                                               │
│     TransitGatewayRouteTableId: tgw-rtb-0631c6177f6066925                                    │
│     State: associated                                                                        │
│   CreationTime: 2022-08-01T15:05:19.000Z                                                     │
│   Tags: []                                                                                   │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::TransitGatewayAttachment │ tgw-attach::tgw-09547b88bbdb2ac86::vpn::vpn-0b9245694abbd2… │
└───────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::TransitGatewayAttachment&quot; executed in 6s, 116 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::TransitGatewayAttachment from aws                                                     │
├──────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-attach::tgw-09547b88bbdb2ac86::vpn::vpn-0b9245694abbd2b12                          │
│ managedByUs: NO                                                                              │
│ live:                                                                                        │
│   TransitGatewayAttachmentId: tgw-attach-05c106d9430c6ee85                                   │
│   TransitGatewayId: tgw-09547b88bbdb2ac86                                                    │
│   TransitGatewayOwnerId: 840541460064                                                        │
│   ResourceOwnerId: 840541460064                                                              │
│   ResourceType: vpn                                                                          │
│   ResourceId: vpn-0b9245694abbd2b12                                                          │
│   State: available                                                                           │
│   Association:                                                                               │
│     TransitGatewayRouteTableId: tgw-rtb-0631c6177f6066925                                    │
│     State: associated                                                                        │
│   CreationTime: 2022-08-01T15:05:19.000Z                                                     │
│   Tags: []                                                                                   │
│                                                                                              │
└──────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                         │
├───────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::TransitGatewayAttachment │ tgw-attach::tgw-09547b88bbdb2ac86::vpn::vpn-0b9245694abbd2… │
└───────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::TransitGatewayAttachment" executed in 6s, 116 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

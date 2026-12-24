// docs/Providers/AWS/resources/EC2/VpnGateway.md
var frontmatter = {
	"id": "VpnGateway",
	"title": "Vpn Gateway"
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
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vpn-gateway">Vpn Gateway</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#VpnGateways:">Vpn Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;vpw&quot;,
    properties: ({}) => ({
      AmazonSideAsn: 64512,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"vpw"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AmazonSideAsn</span>: <span class="hljs-number">64512</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/site2site">site2site</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-azure">vpn aws azure</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpngatewaycommandinput.html">CreateVpnGatewayCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Route.md">EC2 Route</a></li>
<li><a href="./VpnConnection.md">VpnConnection</a></li>
<li><a href="./VpnGatewayAttachment.md">VpnGatewayAttachment</a></li>
<li><a href="./VpnGatewayRoutePropagation.md">VpnGatewayRoutePropagation</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t VpnGateway
" style="position: relative;">gc l -t VpnGateway
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnGateway from aws                                          │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpw                                                           │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
│   VpcAttachments: []                                                │
│   VpnGatewayId: vgw-06555515abec40521                               │
│   AmazonSideAsn: 64512                                              │
│   Tags:                                                             │
│     - Key: gc-created-by-provider                                   │
│       Value: aws                                                    │
│     - Key: gc-managed-by                                            │
│       Value: grucloud                                               │
│     - Key: gc-project-name                                          │
│       Value: customer-gateway                                       │
│     - Key: gc-stage                                                 │
│       Value: dev                                                    │
│     - Key: Name                                                     │
│       Value: vpw                                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├─────────────────┬──────────────────────────────────────────────────┤
│ EC2::VpnGateway │ vpw                                              │
└─────────────────┴──────────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command &quot;gc l -t VpnGateway&quot; executed in 4s, 96 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnGateway from aws                                          │
├─────────────────────────────────────────────────────────────────────┤
│ name: vpw                                                           │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
│   VpcAttachments: []                                                │
│   VpnGatewayId: vgw-06555515abec40521                               │
│   AmazonSideAsn: 64512                                              │
│   Tags:                                                             │
│     - Key: gc-created-by-provider                                   │
│       Value: aws                                                    │
│     - Key: gc-managed-by                                            │
│       Value: grucloud                                               │
│     - Key: gc-project-name                                          │
│       Value: customer-gateway                                       │
│     - Key: gc-stage                                                 │
│       Value: dev                                                    │
│     - Key: Name                                                     │
│       Value: vpw                                                    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├─────────────────┬──────────────────────────────────────────────────┤
│ EC2::VpnGateway │ vpw                                              │
└─────────────────┴──────────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command "gc l -t VpnGateway" executed in 4s, 96 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

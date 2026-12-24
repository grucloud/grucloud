// docs/Providers/AWS/resources/EC2/VpnGatewayAttachment.md
var frontmatter = {
	"id": "VpnGatewayAttachment",
	"title": "Vpn Gateway Attachment"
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
var contentHtml = `<h1 id="vpn-gateway-attachment">Vpn Gateway Attachment</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#VpnGateways:">Vpn Gateway Attachment</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnGatewayAttachment&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      vpc: &quot;vpc-vpn&quot;,
      vpnGateway: &quot;vpw&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnGatewayAttachment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-vpn"</span>,
      <span class="hljs-attr">vpnGateway</span>: <span class="hljs-string">"vpw"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/attachvpngatewaycommandinput.html">AttachVpnGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">EC2 Vpc</a></li>
<li><a href="./VpnGateway.md">EC2 Vpn Gateway</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VpnGatewayAttachment
" style="position: relative;">gc l -t EC2::VpnGatewayAttachment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnGatewayAttachment from aws                                                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpn-gw-attach::vpw::vpc-vpn                                                      │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   State: attached                                                                      │
│   VpcId: vpc-005e818650b3a73a3                                                         │
│   VpnGatewayId: vgw-0983be2378ac90841                                                  │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                   │
├───────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::VpnGatewayAttachment │ vpn-gw-attach::vpw::vpc-vpn                               │
└───────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::VpnGatewayAttachment&quot; executed in 3s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnGatewayAttachment from aws                                                   │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpn-gw-attach::vpw::vpc-vpn                                                      │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   State: attached                                                                      │
│   VpcId: vpc-005e818650b3a73a3                                                         │
│   VpnGatewayId: vgw-0983be2378ac90841                                                  │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                   │
├───────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::VpnGatewayAttachment │ vpn-gw-attach::vpw::vpc-vpn                               │
└───────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::VpnGatewayAttachment" executed in 3s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/EC2/ClientVpnTargetNetwork.md
var frontmatter = {
	"id": "ClientVpnTargetNetwork",
	"title": "Client Vpn Target Network"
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
var contentHtml = `<h1 id="client-vpn-target-network">Client Vpn Target Network</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#ClientVPNEndpoints:">Client VPN Target Network</a></p>
<p>This resource associate a client vpn endpoint with a subnet</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClientVpnTargetNetwork&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      clientVpnEndpoint: &quot;client-vpn&quot;,
      subnet: &quot;vpc-default::subnet-default-a&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClientVpnTargetNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">clientVpnEndpoint</span>: <span class="hljs-string">"client-vpn"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"vpc-default::subnet-default-a"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/client-vpn-endpoint">client-vpn-endpoint</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/modules/associateclientvpntargetnetworkrequest.html">AssociateClientVpnTargetNetworkRequest</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./ClientVpnEndpoint.md">ClientVpnEndpoint</a></li>
<li><a href="./Subnet.md">Subnet</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::ClientVpnTargetNetwork
" style="position: relative;">gc l -t EC2::ClientVpnTargetNetwork
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnTargetNetwork from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn-target-assoc::client-vpn::vpc::subnet-private1-us-east-1a                 │
│ managedByUs: Yes                                                                           │
│ live:                                                                                      │
│   SubnetId: subnet-02bef9542a54f73b4                                                       │
│   AssociationId: cvpn-assoc-09ed5c32a2272c9d8                                              │
│   VpcId: vpc-009ff6fdeab48a06f                                                             │
│   ClientVpnEndpointId: cvpn-endpoint-0abdc545b56e8eb1d                                     │
│   Status:                                                                                  │
│     Code: associated                                                                       │
│   SecurityGroups:                                                                          │
│     - &quot;sg-0b7a6e74dbecea543&quot;                                                               │
│                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                       │
├─────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnTargetNetwork │ client-vpn-target-assoc::client-vpn::vpc::subnet-private1-… │
└─────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::ClientVpnTargetNetwork&quot; executed in 5s, 109 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnTargetNetwork from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn-target-assoc::client-vpn::vpc::subnet-private1-us-east-1a                 │
│ managedByUs: Yes                                                                           │
│ live:                                                                                      │
│   SubnetId: subnet-02bef9542a54f73b4                                                       │
│   AssociationId: cvpn-assoc-09ed5c32a2272c9d8                                              │
│   VpcId: vpc-009ff6fdeab48a06f                                                             │
│   ClientVpnEndpointId: cvpn-endpoint-0abdc545b56e8eb1d                                     │
│   Status:                                                                                  │
│     Code: associated                                                                       │
│   SecurityGroups:                                                                          │
│     - "sg-0b7a6e74dbecea543"                                                               │
│                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                       │
├─────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnTargetNetwork │ client-vpn-target-assoc::client-vpn::vpc::subnet-private1-… │
└─────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::ClientVpnTargetNetwork" executed in 5s, 109 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

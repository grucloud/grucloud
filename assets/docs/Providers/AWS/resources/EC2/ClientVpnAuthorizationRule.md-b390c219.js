// docs/Providers/AWS/resources/EC2/ClientVpnAuthorizationRule.md
var frontmatter = {
	"id": "ClientVpnAuthorizationRule",
	"title": "Client Vpn Authorization Rule"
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
var contentHtml = `<h1 id="client-vpn-authorization-rule">Client Vpn Authorization Rule</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#ClientVPNEndpoints:">Client VPN Authorization Rule</a></p>
<p>This resource authorizes a client vpn endpoint with a CIDR</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ClientVpnAuthorizationRule&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      TargetNetworkCidr: &quot;10.0.0.0/16&quot;,
      AuthorizeAllGroups: true,
    }),
    dependencies: ({}) => ({
      clientVpnEndpoint: &quot;client-vpn&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ClientVpnAuthorizationRule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">TargetNetworkCidr</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
      <span class="hljs-title class_">AuthorizeAllGroups</span>: <span class="hljs-literal">true</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">clientVpnEndpoint</span>: <span class="hljs-string">"client-vpn"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/authorizeclientvpningresscommandinput.html">AuthorizeClientVpnIngressCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./ClientVpnEndpoint.md">ClientVpnEndpoint</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::ClientVpnAuthorizationRule
" style="position: relative;">gc l -t EC2::ClientVpnAuthorizationRule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnAuthorizationRule from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn-rule-assoc::client-vpn::10.0.0.0/16                                           │
│ managedByUs: Yes                                                                               │
│ live:                                                                                          │
│   TargetNetworkCidr: 10.0.0.0/16                                                               │
│   AuthorizeAllGroups: true                                                                     │
│   ClientVpnEndpointId: cvpn-endpoint-0e96eded654443785                                         │
│   GroupId:                                                                                     │
│   Status:                                                                                      │
│     Code: active                                                                               │
│                                                                                                │
└────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                           │
├─────────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnAuthorizationRule │ client-vpn-rule-assoc::client-vpn::10.0.0.0/16              │
└─────────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::ClientVpnAuthorizationRule&quot; executed in 5s, 115 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ClientVpnAuthorizationRule from aws                                                     │
├────────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: client-vpn-rule-assoc::client-vpn::10.0.0.0/16                                           │
│ managedByUs: Yes                                                                               │
│ live:                                                                                          │
│   TargetNetworkCidr: 10.0.0.0/16                                                               │
│   AuthorizeAllGroups: true                                                                     │
│   ClientVpnEndpointId: cvpn-endpoint-0e96eded654443785                                         │
│   GroupId:                                                                                     │
│   Status:                                                                                      │
│     Code: active                                                                               │
│                                                                                                │
└────────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                           │
├─────────────────────────────────┬─────────────────────────────────────────────────────────────┤
│ EC2::ClientVpnAuthorizationRule │ client-vpn-rule-assoc::client-vpn::10.0.0.0/16              │
└─────────────────────────────────┴─────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::ClientVpnAuthorizationRule" executed in 5s, 115 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

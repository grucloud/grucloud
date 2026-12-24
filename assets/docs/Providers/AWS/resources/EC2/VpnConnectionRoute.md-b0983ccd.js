// docs/Providers/AWS/resources/EC2/VpnConnectionRoute.md
var frontmatter = {
	"id": "VpnConnectionRoute",
	"title": "Vpn Connection Route"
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
var contentHtml = `<h1 id="vpn-connection-route">Vpn Connection Route</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#VpnConnections:">Vpn Connection Route</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnConnectionRoute&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      DestinationCidrBlock: &quot;192.168.0.0/24&quot;,
    }),
    dependencies: ({}) => ({
      vpnConnection: &quot;vpn-gcp&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnConnectionRoute"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DestinationCidrBlock</span>: <span class="hljs-string">"192.168.0.0/24"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpnConnection</span>: <span class="hljs-string">"vpn-gcp"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-azure">vpn aws azure</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-gcp">vpn aws gcp</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpnconnectionroutecommandinput.html">CreateVpnConnectionRouteCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./VpnConnection.md">EC2 Vpn Connection</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VpnConnectionRoute
" style="position: relative;">gc l -t EC2::VpnConnectionRoute
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 2 providers: aws, google
✓ aws us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnConnectionRoute from aws                                                 │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpn-conn-route::vpn-gcp::192.168.0.0/24                                      │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   DestinationCidrBlock: 192.168.0.0/24                                             │
│   State: available                                                                 │
│   VpnConnectionId: vpn-0a08cbcbef6af949f                                           │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────┬─────────────────────────────────────────────────────────┤
│ EC2::VpnConnectionRoute │ vpn-conn-route::vpn-gcp::192.168.0.0/24                 │
└─────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 providers
Command &quot;gc l -t EC2::VpnConnectionRoute&quot; executed in 4s, 113 MB
" style="position: relative;">Listing resources on 2 providers: aws, google
✓ aws us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpnConnectionRoute from aws                                                 │
├────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpn-conn-route::vpn-gcp::192.168.0.0/24                                      │
│ managedByUs: Yes                                                                   │
│ live:                                                                              │
│   DestinationCidrBlock: 192.168.0.0/24                                             │
│   State: available                                                                 │
│   VpnConnectionId: vpn-0a08cbcbef6af949f                                           │
│                                                                                    │
└────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                               │
├─────────────────────────┬─────────────────────────────────────────────────────────┤
│ EC2::VpnConnectionRoute │ vpn-conn-route::vpn-gcp::192.168.0.0/24                 │
└─────────────────────────┴─────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 providers
Command "gc l -t EC2::VpnConnectionRoute" executed in 4s, 113 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

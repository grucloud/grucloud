// docs/Providers/AWS/resources/EC2/CustomerGateway.md
var frontmatter = {
	"id": "CustomerGateway",
	"title": "Customer Gateway"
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
var contentHtml = `<h1 id="customer-gateway">Customer Gateway</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#CustomerGateways:">Customer Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CustomerGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;cgw&quot;,
    properties: ({}) => ({
      BgpAsn: &quot;65000&quot;,
      IpAddress: &quot;1.1.1.1&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CustomerGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"cgw"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">BgpAsn</span>: <span class="hljs-string">"65000"</span>,
      <span class="hljs-title class_">IpAddress</span>: <span class="hljs-string">"1.1.1.1"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createcustomergatewaycommandinput.html">CreateCustomerGatewayCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VpnConnection.md">VpnConnection</a></li>
<li><a href="../NetworkManager/CustomerGatewayAssociation.md">Network Manager Customer Gateway Association</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t CustomerGateway
" style="position: relative;">gc l -t CustomerGateway
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::CustomerGateway from aws                                     │
├─────────────────────────────────────────────────────────────────────┤
│ name: cgw                                                           │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   BgpAsn: 65000                                                     │
│   CustomerGatewayId: cgw-0d899ea9051e3fdc1                          │
│   IpAddress: 1.1.1.1                                                │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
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
│       Value: cgw                                                    │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────┬─────────────────────────────────────────────┤
│ EC2::CustomerGateway │ cgw                                         │
└──────────────────────┴─────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command &quot;gc l -t CustomerGateway&quot; executed in 4s, 96 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────┐
│ 1 EC2::CustomerGateway from aws                                     │
├─────────────────────────────────────────────────────────────────────┤
│ name: cgw                                                           │
│ managedByUs: Yes                                                    │
│ live:                                                               │
│   BgpAsn: 65000                                                     │
│   CustomerGatewayId: cgw-0d899ea9051e3fdc1                          │
│   IpAddress: 1.1.1.1                                                │
│   State: available                                                  │
│   Type: ipsec.1                                                     │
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
│       Value: cgw                                                    │
│                                                                     │
├─────────────────────────────────────────────────────────────────────┤


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────┐
│ aws                                                                │
├──────────────────────┬─────────────────────────────────────────────┤
│ EC2::CustomerGateway │ cgw                                         │
└──────────────────────┴─────────────────────────────────────────────┘
1 resources, 1 type, 1 provider
Command "gc l -t CustomerGateway" executed in 4s, 96 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

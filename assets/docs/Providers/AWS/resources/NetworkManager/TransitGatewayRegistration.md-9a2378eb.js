// docs/Providers/AWS/resources/NetworkManager/TransitGatewayRegistration.md
var frontmatter = {
	"id": "TransitGatewayRegistration",
	"title": "Transit Gateway Registration"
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
var contentHtml = `<h1 id="transit-gateway-registration">Transit Gateway Registration</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Transit Gateway Registration</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TransitGatewayRegistration&quot;,
    group: &quot;NetworkManager&quot;,
    dependencies: ({}) => ({
      globalNetwork: &quot;cloudwan-module-without&quot;,
      transitGateway: &quot;my-tgw&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TransitGatewayRegistration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkManager"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">globalNetwork</span>: <span class="hljs-string">"cloudwan-module-without"</span>,
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"my-tgw"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/registertransitgatewaycommandinput.html">RegisterTransitGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">Global Network</a></li>
<li><a href="../EC2/TransitGateway.md">Transit Gateway</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkManager::TransitGatewayRegistration
" style="position: relative;">gc l -t NetworkManager::TransitGatewayRegistration
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::TransitGatewayRegistration from aws                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-assoc::cloudwan-module-without::arn:aws:ec2:us-east-1:8405414600… │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   GlobalNetworkId: global-network-0e047584f629541a5                         │
│   State:                                                                    │
│     Code: AVAILABLE                                                         │
│   TransitGatewayArn: arn:aws:ec2:us-east-1:840541460064:transit-gateway/tg… │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────────────────────────────┬───────────────────────────────┤
│ NetworkManager::TransitGatewayRegistration │ tgw-assoc::cloudwan-module-w… │
└────────────────────────────────────────────┴───────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkManager::TransitGatewayRegistration&quot; executed in 5s, 104 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::TransitGatewayRegistration from aws                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: tgw-assoc::cloudwan-module-without::arn:aws:ec2:us-east-1:8405414600… │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   GlobalNetworkId: global-network-0e047584f629541a5                         │
│   State:                                                                    │
│     Code: AVAILABLE                                                         │
│   TransitGatewayArn: arn:aws:ec2:us-east-1:840541460064:transit-gateway/tg… │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├────────────────────────────────────────────┬───────────────────────────────┤
│ NetworkManager::TransitGatewayRegistration │ tgw-assoc::cloudwan-module-w… │
└────────────────────────────────────────────┴───────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkManager::TransitGatewayRegistration" executed in 5s, 104 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/NetworkManager/GlobalNetwork.md
var frontmatter = {
	"id": "GlobalNetwork",
	"title": "Global Network"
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
var contentHtml = `<h1 id="global-network">Global Network</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Global Network</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GlobalNetwork&quot;,
    group: &quot;NetworkManager&quot;,
    name: &quot;cloudwan-module-without&quot;,
    properties: ({}) => ({
      Description: &quot;Global Network - AWS CloudWAN Module&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GlobalNetwork"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkManager"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"cloudwan-module-without"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Global Network - AWS CloudWAN Module"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/createglobalnetworkcommandinput.html">CreateGlobalNetworkCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./CoreNetwork.md">Core Network</a></li>
<li><a href="./Site.md">Site</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t GlobalNetwork
" style="position: relative;">gc l -t GlobalNetwork
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::GlobalNetwork from aws                             │
├──────────────────────────────────────────────────────────────────────┤
│ name: cloudwan-module-without                                        │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreatedAt: 2022-07-01T21:04:52.000Z                                │
│   Description: Global Network - AWS CloudWAN Module                  │
│   GlobalNetworkArn: arn:aws:networkmanager::840541460064:global-net… │
│   GlobalNetworkId: global-network-0edaf3ada7cafe3cc                  │
│   State: AVAILABLE                                                   │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: cloud-wan                                               │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: cloudwan-module-without                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────────────┬─────────────────────────────────────┤
│ NetworkManager::GlobalNetwork │ cloudwan-module-without             │
└───────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t GlobalNetwork&quot; executed in 7s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::GlobalNetwork from aws                             │
├──────────────────────────────────────────────────────────────────────┤
│ name: cloudwan-module-without                                        │
│ managedByUs: Yes                                                     │
│ live:                                                                │
│   CreatedAt: 2022-07-01T21:04:52.000Z                                │
│   Description: Global Network - AWS CloudWAN Module                  │
│   GlobalNetworkArn: arn:aws:networkmanager::840541460064:global-net… │
│   GlobalNetworkId: global-network-0edaf3ada7cafe3cc                  │
│   State: AVAILABLE                                                   │
│   Tags:                                                              │
│     - Key: gc-created-by-provider                                    │
│       Value: aws                                                     │
│     - Key: gc-managed-by                                             │
│       Value: grucloud                                                │
│     - Key: gc-project-name                                           │
│       Value: cloud-wan                                               │
│     - Key: gc-stage                                                  │
│       Value: dev                                                     │
│     - Key: Name                                                      │
│       Value: cloudwan-module-without                                 │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────┐
│ aws                                                                 │
├───────────────────────────────┬─────────────────────────────────────┤
│ NetworkManager::GlobalNetwork │ cloudwan-module-without             │
└───────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t GlobalNetwork" executed in 7s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

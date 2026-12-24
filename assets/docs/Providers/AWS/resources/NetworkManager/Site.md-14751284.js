// docs/Providers/AWS/resources/NetworkManager/Site.md
var frontmatter = {
	"id": "Site",
	"title": "Site"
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
var contentHtml = `<h1 id="site">Site</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Site</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Site&quot;,
    group: &quot;NetworkManager&quot;,
    name: &quot;office&quot;,
    properties: ({}) => ({
      Location: {
        Address: &quot;rue de la paix&quot;,
        Latitude: &quot;0&quot;,
        Longitude: &quot;0&quot;,
      },
    }),
    dependencies: ({}) => ({
      globalNetwork: &quot;cloudwan-module-without&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Site"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"NetworkManager"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"office"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Location</span>: {
        <span class="hljs-title class_">Address</span>: <span class="hljs-string">"rue de la paix"</span>,
        <span class="hljs-title class_">Latitude</span>: <span class="hljs-string">"0"</span>,
        <span class="hljs-title class_">Longitude</span>: <span class="hljs-string">"0"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">globalNetwork</span>: <span class="hljs-string">"cloudwan-module-without"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/createsitecommandinput.html">CreateSiteCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">Global Network</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Device.md">Device</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkManager::Site
" style="position: relative;">gc l -t NetworkManager::Site
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Site from aws                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: office                                                                │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   CreatedAt: 2022-07-02T15:03:59.000Z                                       │
│   GlobalNetworkId: global-network-0e047584f629541a5                         │
│   Location:                                                                 │
│     Address: rue de la paix                                                 │
│     Latitude: 0                                                             │
│     Longitude: 0                                                            │
│   SiteArn: arn:aws:networkmanager::840541460064:site/global-network-0e0475… │
│   SiteId: site-02c131567cc36cd69                                            │
│   State: AVAILABLE                                                          │
│   Tags:                                                                     │
│     - Key: Name                                                             │
│       Value: office                                                         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├──────────────────────┬─────────────────────────────────────────────────────┤
│ NetworkManager::Site │ office                                              │
└──────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkManager::Site&quot; executed in 6s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Site from aws                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: office                                                                │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   CreatedAt: 2022-07-02T15:03:59.000Z                                       │
│   GlobalNetworkId: global-network-0e047584f629541a5                         │
│   Location:                                                                 │
│     Address: rue de la paix                                                 │
│     Latitude: 0                                                             │
│     Longitude: 0                                                            │
│   SiteArn: arn:aws:networkmanager::840541460064:site/global-network-0e0475… │
│   SiteId: site-02c131567cc36cd69                                            │
│   State: AVAILABLE                                                          │
│   Tags:                                                                     │
│     - Key: Name                                                             │
│       Value: office                                                         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                        │
├──────────────────────┬─────────────────────────────────────────────────────┤
│ NetworkManager::Site │ office                                              │
└──────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkManager::Site" executed in 6s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

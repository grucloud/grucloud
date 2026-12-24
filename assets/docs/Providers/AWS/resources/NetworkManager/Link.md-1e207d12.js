// docs/Providers/AWS/resources/NetworkManager/Link.md
var frontmatter = {
	"id": "Link",
	"title": "Link"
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
var contentHtml = `<h1 id="link">Link</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Link</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/createlinkcommandinput.html">CreateLinkCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">Global Network</a></li>
<li><a href="./Site.md">Site</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Connection.md">Connection</a></li>
<li><a href="./CustomerGatewayAssociation.md">CustomerGatewayAssociation</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkManager::Link
" style="position: relative;">gc l -t NetworkManager::Link
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Link from aws                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-link                                                              │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   Bandwidth:                                                               │
│     DownloadSpeed: 1                                                       │
│     UploadSpeed: 1                                                         │
│   CreatedAt: 2022-07-02T20:50:41.000Z                                      │
│   GlobalNetworkId: global-network-0a9d457d5fcc23069                        │
│   LinkArn: arn:aws:networkmanager::840541460064:link/global-network-0a9d4… │
│   LinkId: link-0a9a01c05c66adcc0                                           │
│   SiteId: site-06cbb6420d008d332                                           │
│   State: AVAILABLE                                                         │
│   Tags:                                                                    │
│     - Key: Name                                                            │
│       Value: my-link                                                       │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────┬────────────────────────────────────────────────────┤
│ NetworkManager::Link │ my-link                                            │
└──────────────────────┴────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkManager::Link&quot; executed in 11s, 108 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Link from aws                                            │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-link                                                              │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   Bandwidth:                                                               │
│     DownloadSpeed: 1                                                       │
│     UploadSpeed: 1                                                         │
│   CreatedAt: 2022-07-02T20:50:41.000Z                                      │
│   GlobalNetworkId: global-network-0a9d457d5fcc23069                        │
│   LinkArn: arn:aws:networkmanager::840541460064:link/global-network-0a9d4… │
│   LinkId: link-0a9a01c05c66adcc0                                           │
│   SiteId: site-06cbb6420d008d332                                           │
│   State: AVAILABLE                                                         │
│   Tags:                                                                    │
│     - Key: Name                                                            │
│       Value: my-link                                                       │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├──────────────────────┬────────────────────────────────────────────────────┤
│ NetworkManager::Link │ my-link                                            │
└──────────────────────┴────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkManager::Link" executed in 11s, 108 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

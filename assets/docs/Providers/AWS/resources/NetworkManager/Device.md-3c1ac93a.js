// docs/Providers/AWS/resources/NetworkManager/Device.md
var frontmatter = {
	"id": "Device",
	"title": "Device"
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
var contentHtml = `<h1 id="device">Device</h1>
<p>Provides a <a href="https://us-west-2.console.aws.amazon.com/networkmanager/home#/networks">Device</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/NetworkManager/cloud-wan">cloud-wan</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-networkmanager/interfaces/createdevicecommandinput.html">CreateDeviceCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./GlobalNetwork.md">Global Network</a></li>
<li><a href="./Site.md">Site</a></li>
<li><a href="./CustomerGatewayAssociation.md">CustomerGatewayAssociation</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./Connection.md">Connection</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkManager::Device
" style="position: relative;">gc l -t NetworkManager::Device
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Device from aws                                          │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-device                                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   CreatedAt: 2022-07-02T20:46:27.000Z                                      │
│   DeviceArn: arn:aws:networkmanager::840541460064:device/global-network-0… │
│   DeviceId: device-07de31036acfd312e                                       │
│   GlobalNetworkId: global-network-0a9d457d5fcc23069                        │
│   Location:                                                                │
│     Address: king's street                                                 │
│     Latitude: 0                                                            │
│     Longitude: 0                                                           │
│   Model: switch                                                            │
│   SerialNumber: 123                                                        │
│   SiteId: site-06cbb6420d008d332                                           │
│   State: AVAILABLE                                                         │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: cloud-wan                                                     │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: my-device                                                     │
│   Type: 927                                                                │
│   Vendor: cisco                                                            │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├────────────────────────┬──────────────────────────────────────────────────┤
│ NetworkManager::Device │ my-device                                        │
└────────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkManager::Device&quot; executed in 9s, 112 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────┐
│ 1 NetworkManager::Device from aws                                          │
├────────────────────────────────────────────────────────────────────────────┤
│ name: my-device                                                            │
│ managedByUs: Yes                                                           │
│ live:                                                                      │
│   CreatedAt: 2022-07-02T20:46:27.000Z                                      │
│   DeviceArn: arn:aws:networkmanager::840541460064:device/global-network-0… │
│   DeviceId: device-07de31036acfd312e                                       │
│   GlobalNetworkId: global-network-0a9d457d5fcc23069                        │
│   Location:                                                                │
│     Address: king's street                                                 │
│     Latitude: 0                                                            │
│     Longitude: 0                                                           │
│   Model: switch                                                            │
│   SerialNumber: 123                                                        │
│   SiteId: site-06cbb6420d008d332                                           │
│   State: AVAILABLE                                                         │
│   Tags:                                                                    │
│     - Key: gc-created-by-provider                                          │
│       Value: aws                                                           │
│     - Key: gc-managed-by                                                   │
│       Value: grucloud                                                      │
│     - Key: gc-project-name                                                 │
│       Value: cloud-wan                                                     │
│     - Key: gc-stage                                                        │
│       Value: dev                                                           │
│     - Key: Name                                                            │
│       Value: my-device                                                     │
│   Type: 927                                                                │
│   Vendor: cisco                                                            │
│                                                                            │
└────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────┐
│ aws                                                                       │
├────────────────────────┬──────────────────────────────────────────────────┤
│ NetworkManager::Device │ my-device                                        │
└────────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkManager::Device" executed in 9s, 112 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

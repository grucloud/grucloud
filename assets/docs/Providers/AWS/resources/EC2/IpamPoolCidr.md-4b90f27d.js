// docs/Providers/AWS/resources/EC2/IpamPoolCidr.md
var frontmatter = {
	"id": "IpamPoolCird",
	"title": "IPAM Pool CIDR"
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ipam-pool-cidr">IPAM Pool CIDR</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ipam/home?#Pools">VPC IP Address Manager Pool CIDR</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;IpamPoolCidr&quot;,
    group: &quot;EC2&quot;,
    properties: ({}) => ({
      Cidr: &quot;10.0.0.0/28&quot;,
    }),
    dependencies: ({}) => ({
      ipamPool: &quot;my-pool&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"IpamPoolCidr"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Cidr</span>: <span class="hljs-string">"10.0.0.0/28"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">ipamPool</span>: <span class="hljs-string">"my-pool"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/ipam">ipam</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/modules/allocateipampoolcidrrequest.html">AllocateIpamPoolCidrRequest</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./IpamPool.md">IpamPool</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the ipam pools CIDR with the <em>IpamPoolCidr</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t IpamPoolCidr
" style="position: relative;">gc l -t IpamPoolCidr
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::IpamPoolCidr from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: 10.0.0.0/28                                                         │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Cidr: 10.0.0.0/28                                                       │
│   State: provisioned                                                      │
│   IpamPoolId: ipam-pool-0126924e76591525f                                 │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ EC2::IpamPoolCidr │ 10.0.0.0/28                                          │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::IpamPoolCidr&quot; executed in 5s, 172 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::IpamPoolCidr from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: 10.0.0.0/28                                                         │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Cidr: 10.0.0.0/28                                                       │
│   State: provisioned                                                      │
│   IpamPoolId: ipam-pool-0126924e76591525f                                 │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ EC2::IpamPoolCidr │ 10.0.0.0/28                                          │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::IpamPoolCidr" executed in 5s, 172 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

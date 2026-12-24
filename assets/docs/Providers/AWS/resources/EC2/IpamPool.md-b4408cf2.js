// docs/Providers/AWS/resources/EC2/IpamPool.md
var frontmatter = {
	"id": "IpamPool",
	"title": "IPAM Pool"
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
		"value": "Listing",
		"id": "listing",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ipam-pool">IPAM Pool</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ipam/home?#Pools">VPC IP Address Manager Pool</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;IpamPool&quot;,
    group: &quot;EC2&quot;,
    name: &quot;my-pool&quot;,
    properties: ({ config }) => ({
      IpamScopeType: &quot;private&quot;,
      IpamRegion: \`\${config.region}\`,
      Description: &quot;&quot;,
      AutoImport: false,
      AddressFamily: &quot;ipv4&quot;,
      AllocationMinNetmaskLength: 0,
      AllocationMaxNetmaskLength: 32,
    }),
    dependencies: ({}) => ({
      ipamScope: &quot;my-ipam-scope&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"IpamPool"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-pool"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">IpamScopeType</span>: <span class="hljs-string">"private"</span>,
      <span class="hljs-title class_">IpamRegion</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>\`</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">AutoImport</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">AddressFamily</span>: <span class="hljs-string">"ipv4"</span>,
      <span class="hljs-title class_">AllocationMinNetmaskLength</span>: <span class="hljs-number">0</span>,
      <span class="hljs-title class_">AllocationMaxNetmaskLength</span>: <span class="hljs-number">32</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">ipamScope</span>: <span class="hljs-string">"my-ipam-scope"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createipampoolcommandinput.html">CreateIpamPoolCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./IpamScope.md">IpamScope</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./IpamPoolCidr.md">IpamPoolCidr</a></li>
<li><a href="../RAM/ResourceAssociation.md">RAM Resource Association</a></li>
</ul>
<h3 id="listing">Listing</h3>
<p>List the ipam pools with the <em>IpamPool</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t IpamPool
" style="position: relative;">gc l -t IpamPool
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::IpamPool from aws                                                  │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-pool                                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   OwnerId: 548529576214                                                   │
│   IpamPoolId: ipam-pool-0126924e76591525f                                 │
│   IpamPoolArn: arn:aws:ec2::548529576214:ipam-pool/ipam-pool-0126924e765… │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-008b2e37… │
│   IpamScopeType: private                                                  │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-02835b52166df82d6          │
│   IpamRegion: us-east-1                                                   │
│   Locale: None                                                            │
│   PoolDepth: 1                                                            │
│   State: create-complete                                                  │
│   Description:                                                            │
│   AutoImport: false                                                       │
│   AddressFamily: ipv4                                                     │
│   AllocationMinNetmaskLength: 0                                           │
│   AllocationMaxNetmaskLength: 32                                          │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: ipam                                                         │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: my-pool                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────┬──────────────────────────────────────────────────────────┤
│ EC2::IpamPool │ my-pool                                                  │
└───────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::IpamPool&quot; executed in 5s, 174 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::IpamPool from aws                                                  │
├───────────────────────────────────────────────────────────────────────────┤
│ name: my-pool                                                             │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   OwnerId: 548529576214                                                   │
│   IpamPoolId: ipam-pool-0126924e76591525f                                 │
│   IpamPoolArn: arn:aws:ec2::548529576214:ipam-pool/ipam-pool-0126924e765… │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-008b2e37… │
│   IpamScopeType: private                                                  │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-02835b52166df82d6          │
│   IpamRegion: us-east-1                                                   │
│   Locale: None                                                            │
│   PoolDepth: 1                                                            │
│   State: create-complete                                                  │
│   Description:                                                            │
│   AutoImport: false                                                       │
│   AddressFamily: ipv4                                                     │
│   AllocationMinNetmaskLength: 0                                           │
│   AllocationMaxNetmaskLength: 32                                          │
│   Tags:                                                                   │
│     - Key: gc-created-by-provider                                         │
│       Value: aws                                                          │
│     - Key: gc-managed-by                                                  │
│       Value: grucloud                                                     │
│     - Key: gc-project-name                                                │
│       Value: ipam                                                         │
│     - Key: gc-stage                                                       │
│       Value: dev                                                          │
│     - Key: Name                                                           │
│       Value: my-pool                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────┬──────────────────────────────────────────────────────────┤
│ EC2::IpamPool │ my-pool                                                  │
└───────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::IpamPool" executed in 5s, 174 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

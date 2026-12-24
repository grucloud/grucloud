// docs/Providers/AWS/resources/EC2/Ipam.md
var frontmatter = {
	"id": "Ipam",
	"title": "IPAM"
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ipam">IPAM</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ipam/home#:">VPC IP Address Manager</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Ipam&quot;,
    group: &quot;EC2&quot;,
    name: &quot;ipam&quot;,
    properties: ({ config }) => ({
      IpamRegion: \`\${config.region}\`,
      Description: &quot;&quot;,
      OperatingRegions: [
        {
          RegionName: &quot;us-east-1&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Ipam"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"ipam"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">IpamRegion</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>\`</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
      <span class="hljs-title class_">OperatingRegions</span>: [
        {
          <span class="hljs-title class_">RegionName</span>: <span class="hljs-string">"us-east-1"</span>,
        },
      ],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createipamcommandinput.html">CreateIpamCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./IpamScope.md">Ipam Scope</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the ipams with the <em>Ipam</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Ipam
" style="position: relative;">gc l -t Ipam
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Ipam from aws                                                  │
├───────────────────────────────────────────────────────────────────────┤
│ name: ipam                                                            │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   OwnerId: 548529576214                                               │
│   IpamId: ipam-0410696e1d9d50050                                      │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-0410696e1d9d50050      │
│   IpamRegion: us-east-1                                               │
│   PublicDefaultScopeId: ipam-scope-05ae5da3c6b99b0bd                  │
│   PrivateDefaultScopeId: ipam-scope-0e06a9c81ecdc617a                 │
│   ScopeCount: 2                                                       │
│   Description:                                                        │
│   OperatingRegions:                                                   │
│     - RegionName: us-east-1                                           │
│   State: create-complete                                              │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: ipam                                                     │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: ipam                                                     │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────┬──────────────────────────────────────────────────────────┤
│ EC2::Ipam │ ipam                                                     │
└───────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Ipam&quot; executed in 3s, 155 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Ipam from aws                                                  │
├───────────────────────────────────────────────────────────────────────┤
│ name: ipam                                                            │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   OwnerId: 548529576214                                               │
│   IpamId: ipam-0410696e1d9d50050                                      │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-0410696e1d9d50050      │
│   IpamRegion: us-east-1                                               │
│   PublicDefaultScopeId: ipam-scope-05ae5da3c6b99b0bd                  │
│   PrivateDefaultScopeId: ipam-scope-0e06a9c81ecdc617a                 │
│   ScopeCount: 2                                                       │
│   Description:                                                        │
│   OperatingRegions:                                                   │
│     - RegionName: us-east-1                                           │
│   State: create-complete                                              │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: ipam                                                     │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: ipam                                                     │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├───────────┬──────────────────────────────────────────────────────────┤
│ EC2::Ipam │ ipam                                                     │
└───────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Ipam" executed in 3s, 155 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

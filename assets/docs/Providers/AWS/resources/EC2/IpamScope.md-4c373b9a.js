// docs/Providers/AWS/resources/EC2/IpamScope.md
var frontmatter = {
	"id": "IpamScope",
	"title": "IPAM Scope"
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
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="ipam-scope">IPAM Scope</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ipam/home?#Scopes">VPC IP Address Manager Scope</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;IpamScope&quot;,
    group: &quot;EC2&quot;,
    name: &quot;my-ipam-scope&quot;,
    properties: ({ config }) => ({
      IpamRegion: \`\${config.region}\`,
      IpamScopeType: &quot;private&quot;,
      IsDefault: false,
      Description: &quot;&quot;,
    }),
    dependencies: ({}) => ({
      ipam: &quot;ipam&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"IpamScope"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"my-ipam-scope"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">IpamRegion</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>\`</span>,
      <span class="hljs-title class_">IpamScopeType</span>: <span class="hljs-string">"private"</span>,
      <span class="hljs-title class_">IsDefault</span>: <span class="hljs-literal">false</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">ipam</span>: <span class="hljs-string">"ipam"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createipamscopecommandinput.html">CreateIpamScopeCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Ipam.md">Ipam</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./IpamPool.md">Ipam Pool</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the ipam scopes with the <em>IpamScope</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t IpamScope
" style="position: relative;">gc l -t IpamScope
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::IpamScope from aws                                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: ipam-scope-04dd070caa9d40f75                                           │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-04dd070caa9d40f75                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-04dd070caa9… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: private                                                     │
│   IsDefault: true                                                            │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags: []                                                                   │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: ipam-scope-06d9e85d28b710534                                           │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-06d9e85d28b710534                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-06d9e85d28b… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: public                                                      │
│   IsDefault: true                                                            │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags: []                                                                   │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-ipam-scope                                                          │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-0cda16456545069f5                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-0cda1645654… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: private                                                     │
│   IsDefault: false                                                           │
│   Description:                                                               │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: ipam                                                            │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: my-ipam-scope                                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::IpamScope │ ipam-scope-04dd070caa9d40f75                               │
│                │ ipam-scope-06d9e85d28b710534                               │
│                │ my-ipam-scope                                              │
└────────────────┴────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t IpamScope&quot; executed in 4s, 163 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 3 EC2::IpamScope from aws                                                    │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: ipam-scope-04dd070caa9d40f75                                           │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-04dd070caa9d40f75                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-04dd070caa9… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: private                                                     │
│   IsDefault: true                                                            │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags: []                                                                   │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: ipam-scope-06d9e85d28b710534                                           │
│ managedByUs: NO                                                              │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-06d9e85d28b710534                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-06d9e85d28b… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: public                                                      │
│   IsDefault: true                                                            │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags: []                                                                   │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-ipam-scope                                                          │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   OwnerId: 548529576214                                                      │
│   IpamScopeId: ipam-scope-0cda16456545069f5                                  │
│   IpamScopeArn: arn:aws:ec2::548529576214:ipam-scope/ipam-scope-0cda1645654… │
│   IpamArn: arn:aws:ec2::548529576214:ipam/ipam-05e91ed4dde7d50c5             │
│   IpamRegion: us-east-1                                                      │
│   IpamScopeType: private                                                     │
│   IsDefault: false                                                           │
│   Description:                                                               │
│   PoolCount: 0                                                               │
│   State: create-complete                                                     │
│   Tags:                                                                      │
│     - Key: gc-created-by-provider                                            │
│       Value: aws                                                             │
│     - Key: gc-managed-by                                                     │
│       Value: grucloud                                                        │
│     - Key: gc-project-name                                                   │
│       Value: ipam                                                            │
│     - Key: gc-stage                                                          │
│       Value: dev                                                             │
│     - Key: Name                                                              │
│       Value: my-ipam-scope                                                   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────────┬────────────────────────────────────────────────────────────┤
│ EC2::IpamScope │ ipam-scope-04dd070caa9d40f75                               │
│                │ ipam-scope-06d9e85d28b710534                               │
│                │ my-ipam-scope                                              │
└────────────────┴────────────────────────────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t IpamScope" executed in 4s, 163 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

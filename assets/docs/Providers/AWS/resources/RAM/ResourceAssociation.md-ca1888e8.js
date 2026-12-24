// docs/Providers/AWS/resources/RAM/ResourceAssociation.md
var frontmatter = {
	"id": "ResourceAssociation",
	"title": "Resource Association"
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
var contentHtml = `<h1 id="resource-association">Resource Association</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ram/home?#Home:">RAM Resource Association</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ResourceAssociation&quot;,
    group: &quot;RAM&quot;,
    properties: ({}) => ({
      external: false,
    }),
    dependencies: ({}) => ({
      resourceShare: &quot;ipam-org-share&quot;,
      ipamPool: &quot;private_org_ipam_scope&quot;,
    }),
  },
  {
    type: &quot;ResourceAssociation&quot;,
    group: &quot;RAM&quot;,
    properties: ({}) => ({
      external: false,
    }),
    dependencies: ({}) => ({
      resourceShare: &quot;r53r-org-share&quot;,
      resolverRule: &quot;root-env&quot;,
    }),
  },
  {
    type: &quot;ResourceAssociation&quot;,
    group: &quot;RAM&quot;,
    properties: ({}) => ({
      external: false,
    }),
    dependencies: ({}) => ({
      resourceShare: &quot;tgw-org-share&quot;,
      transitGateway: &quot;Org_TGW_dev&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourceAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">external</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceShare</span>: <span class="hljs-string">"ipam-org-share"</span>,
      <span class="hljs-attr">ipamPool</span>: <span class="hljs-string">"private_org_ipam_scope"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourceAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">external</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceShare</span>: <span class="hljs-string">"r53r-org-share"</span>,
      <span class="hljs-attr">resolverRule</span>: <span class="hljs-string">"root-env"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ResourceAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"RAM"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">external</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceShare</span>: <span class="hljs-string">"tgw-org-share"</span>,
      <span class="hljs-attr">transitGateway</span>: <span class="hljs-string">"Org_TGW_dev"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RAM/resource-share">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-samples/aws-network-hub-for-terraform">aws-network-hub</a>s</li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ram/interfaces/associateresourcesharecommandinput.html">AssociateResourceShareCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../RAM/ResourceShare.md">RAM Resource Share</a></li>
<li><a href="../EC2/IpamPool.md">EC2 Ipam Pool</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
<li><a href="../EC2/TransitGateway.md">EC2 Transit Gateway</a></li>
<li><a href="../Route53Resolver/Rule.md">Route53Resolver Rule</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t RAM::ResourceAssociation
" style="position: relative;">gc l -t RAM::ResourceAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 RAM::ResourceAssociation from aws                                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-resource-assoc::my-share::undefined                             │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   associatedEntity: arn:aws:ec2:us-east-1:840541460064:subnet/subnet-0cb… │
│   associationType: RESOURCE                                               │
│   creationTime: 2022-08-05T22:01:37.122Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:38.324Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────┬───────────────────────────────────────────────┤
│ RAM::ResourceAssociation │ ram-resource-assoc::my-share::undefined       │
└──────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t RAM::ResourceAssociation&quot; executed in 5s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 RAM::ResourceAssociation from aws                                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: ram-resource-assoc::my-share::undefined                             │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   associatedEntity: arn:aws:ec2:us-east-1:840541460064:subnet/subnet-0cb… │
│   associationType: RESOURCE                                               │
│   creationTime: 2022-08-05T22:01:37.122Z                                  │
│   external: false                                                         │
│   lastUpdatedTime: 2022-08-05T22:01:38.324Z                               │
│   resourceShareArn: arn:aws:ram:us-east-1:840541460064:resource-share/12… │
│   resourceShareName: my-share                                             │
│   status: ASSOCIATED                                                      │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────┬───────────────────────────────────────────────┤
│ RAM::ResourceAssociation │ ram-resource-assoc::my-share::undefined       │
└──────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t RAM::ResourceAssociation" executed in 5s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/EC2/DhcpOptionsAssociation.md
var frontmatter = {
	"id": "DhcpOptionsAssociation",
	"title": "Dhcp Options Association"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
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
var contentHtml = `<h1 id="dhcp-options-association">Dhcp Options Association</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#dhcpOptions:">Dhcp Options Association</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DhcpOptionsAssociation&quot;,
    group: &quot;EC2&quot;,
    name: &quot;dhcp-options-assoc::endpoint_dhcp_options::vpc-4-dhcp-option&quot;,
    dependencies: ({}) => ({
      vpc: &quot;vpc-4-dhcp-option&quot;,
      dhcpOptions: &quot;endpoint_dhcp_options&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DhcpOptionsAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"dhcp-options-assoc::endpoint_dhcp_options::vpc-4-dhcp-option"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"vpc-4-dhcp-option"</span>,
      <span class="hljs-attr">dhcpOptions</span>: <span class="hljs-string">"endpoint_dhcp_options"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/dhcp-options">dhcp options</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./DhcpOptions.md">Dhcp Options</a></li>
<li><a href="./Vpc.md">Vpc</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the dhcp options associations with the <em>EC2::DhcpOptionsAssociation</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::DhcpOptionsAssociation
" style="position: relative;">gc l -t EC2::DhcpOptionsAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::DhcpOptionsAssociation from aws                                 │
├────────────────────────────────────────────────────────────────────────┤
│ name: dhcp-options-assoc::endpoint_dhcp_options::vpc-4-dhcp-option     │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   VpcId: vpc-0f1e07892d85aef1f                                         │
│   DhcpOptionsId: dopt-06df46190c5fa6e5d                                │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├─────────────────────────────┬─────────────────────────────────────────┤
│ EC2::DhcpOptionsAssociation │ dhcp-options-assoc::endpoint_dhcp_opti… │
└─────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::DhcpOptionsAssociation&quot; executed in 4s, 168 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::DhcpOptionsAssociation from aws                                 │
├────────────────────────────────────────────────────────────────────────┤
│ name: dhcp-options-assoc::endpoint_dhcp_options::vpc-4-dhcp-option     │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   VpcId: vpc-0f1e07892d85aef1f                                         │
│   DhcpOptionsId: dopt-06df46190c5fa6e5d                                │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├─────────────────────────────┬─────────────────────────────────────────┤
│ EC2::DhcpOptionsAssociation │ dhcp-options-assoc::endpoint_dhcp_opti… │
└─────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::DhcpOptionsAssociation" executed in 4s, 168 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

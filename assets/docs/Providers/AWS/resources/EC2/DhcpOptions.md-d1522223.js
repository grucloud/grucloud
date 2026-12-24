// docs/Providers/AWS/resources/EC2/DhcpOptions.md
var frontmatter = {
	"id": "DhcpOptions",
	"title": "Dhcp Options"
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
var contentHtml = `<h1 id="dhcp-options">Dhcp Options</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#dhcpOptions:">Dhcp Options</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DhcpOptions&quot;,
    group: &quot;EC2&quot;,
    name: &quot;endpoint_dhcp_options&quot;,
    properties: ({}) => ({
      DhcpConfigurations: [
        {
          Key: &quot;domain-name&quot;,
          Values: [&quot;ec2.internal&quot;],
        },
        {
          Key: &quot;domain-name-servers&quot;,
          Values: [&quot;AmazonProvidedDNS&quot;],
        },
        {
          Key: &quot;ntp-servers&quot;,
          Values: [&quot;169.254.169.123&quot;, &quot;fd00:ec2::123&quot;],
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DhcpOptions"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"endpoint_dhcp_options"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DhcpConfigurations</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"domain-name"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"ec2.internal"</span>],
        },
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"domain-name-servers"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"AmazonProvidedDNS"</span>],
        },
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"ntp-servers"</span>,
          <span class="hljs-title class_">Values</span>: [<span class="hljs-string">"169.254.169.123"</span>, <span class="hljs-string">"fd00:ec2::123"</span>],
        },
      ],
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/dhcp-options">dhcp options</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createdhcpoptionscommandinput.html">CreateDhcpOptionsCommandInput</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./DhcpOptionsAssociation.md">Dhcp Options Association</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List the dhcp options with the <em>DhcpOptions</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t DhcpOptions
" style="position: relative;">gc l -t DhcpOptions
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::DhcpOptions from aws                                            │
├────────────────────────────────────────────────────────────────────────┤
│ name: dopt-036a6462c18e0cce0                                           │
│ managedByUs: NO                                                        │
│ live:                                                                  │
│   DhcpConfigurations:                                                  │
│     - Key: domain-name                                                 │
│       Values:                                                          │
│         - &quot;ec2.internal&quot;                                               │
│     - Key: domain-name-servers                                         │
│       Values:                                                          │
│         - &quot;AmazonProvidedDNS&quot;                                          │
│   DhcpOptionsId: dopt-036a6462c18e0cce0                                │
│   OwnerId: 548529576214                                                │
│   Tags: []                                                             │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ name: endpoint_dhcp_options                                            │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DhcpConfigurations:                                                  │
│     - Key: domain-name                                                 │
│       Values:                                                          │
│         - &quot;ec2.internal&quot;                                               │
│     - Key: domain-name-servers                                         │
│       Values:                                                          │
│         - &quot;AmazonProvidedDNS&quot;                                          │
│     - Key: ntp-servers                                                 │
│       Values:                                                          │
│         - &quot;169.254.169.123&quot;                                            │
│         - &quot;fd00:ec2::123&quot;                                              │
│   DhcpOptionsId: dopt-06df46190c5fa6e5d                                │
│   OwnerId: 548529576214                                                │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: dhcp-options                                              │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: Name                                                        │
│       Value: endpoint_dhcp_options                                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├──────────────────┬────────────────────────────────────────────────────┤
│ EC2::DhcpOptions │ dopt-036a6462c18e0cce0                             │
│                  │ endpoint_dhcp_options                              │
└──────────────────┴────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t DhcpOptions&quot; executed in 4s, 175 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────┐
│ 2 EC2::DhcpOptions from aws                                            │
├────────────────────────────────────────────────────────────────────────┤
│ name: dopt-036a6462c18e0cce0                                           │
│ managedByUs: NO                                                        │
│ live:                                                                  │
│   DhcpConfigurations:                                                  │
│     - Key: domain-name                                                 │
│       Values:                                                          │
│         - "ec2.internal"                                               │
│     - Key: domain-name-servers                                         │
│       Values:                                                          │
│         - "AmazonProvidedDNS"                                          │
│   DhcpOptionsId: dopt-036a6462c18e0cce0                                │
│   OwnerId: 548529576214                                                │
│   Tags: []                                                             │
│                                                                        │
├────────────────────────────────────────────────────────────────────────┤
│ name: endpoint_dhcp_options                                            │
│ managedByUs: Yes                                                       │
│ live:                                                                  │
│   DhcpConfigurations:                                                  │
│     - Key: domain-name                                                 │
│       Values:                                                          │
│         - "ec2.internal"                                               │
│     - Key: domain-name-servers                                         │
│       Values:                                                          │
│         - "AmazonProvidedDNS"                                          │
│     - Key: ntp-servers                                                 │
│       Values:                                                          │
│         - "169.254.169.123"                                            │
│         - "fd00:ec2::123"                                              │
│   DhcpOptionsId: dopt-06df46190c5fa6e5d                                │
│   OwnerId: 548529576214                                                │
│   Tags:                                                                │
│     - Key: gc-created-by-provider                                      │
│       Value: aws                                                       │
│     - Key: gc-managed-by                                               │
│       Value: grucloud                                                  │
│     - Key: gc-project-name                                             │
│       Value: dhcp-options                                              │
│     - Key: gc-stage                                                    │
│       Value: dev                                                       │
│     - Key: Name                                                        │
│       Value: endpoint_dhcp_options                                     │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├──────────────────┬────────────────────────────────────────────────────┤
│ EC2::DhcpOptions │ dopt-036a6462c18e0cce0                             │
│                  │ endpoint_dhcp_options                              │
└──────────────────┴────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t DhcpOptions" executed in 4s, 175 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

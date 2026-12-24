// docs/Providers/AWS/resources/EC2/ElasticIpAddressAssociation.md
var frontmatter = {
	"id": "ElasticIpAddressAssociation",
	"title": "Elastic Ip Address Association"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Depenencies",
		"id": "depenencies",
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
var contentHtml = `<h1 id="elastic-ip-address-association">Elastic Ip Address Association</h1>
<p>Provides an <a href="https://console.aws.amazon.com/ec2/v2/home?#Addresses:">Elastic Ip Address Association</a>
This resource associates an elastic IP address to an EC2 instance.</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ElasticIpAddressAssociation&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      eip: &quot;myip&quot;,
      instance: &quot;web-server-ec2-vpc&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ElasticIpAddressAssociation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">eip</span>: <span class="hljs-string">"myip"</span>,
      <span class="hljs-attr">instance</span>: <span class="hljs-string">"web-server-ec2-vpc"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2">simple ec2 example</a></li>
</ul>
<h3 id="depenencies">Depenencies</h3>
<ul>
<li><a href="./Instance.md">EC2 Instance</a></li>
<li><a href="./ElasticIpAddress.md">Elastic IP Address</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the elastic IP addresses associations with the <em>EC2::ElasticIpAddressAssociation</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::ElasticIpAddressAssociation
" style="position: relative;">gc l -t EC2::ElasticIpAddressAssociation
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ElasticIpAddressAssociation from aws                             │
├─────────────────────────────────────────────────────────────────────────┤
│ name: eip-attach::eip::web-server-ec2-example                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   InstanceId: i-05270666d18a60c37                                       │
│   AllocationId: eipalloc-0084f3b737b18e237                              │
│   AssociationId: eipassoc-041bc14e6cefaadb6                             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├──────────────────────────────────┬─────────────────────────────────────┤
│ EC2::ElasticIpAddressAssociation │ eip-attach::eip::web-server-ec2-ex… │
└──────────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EC2::ElasticIpAddressAssociation&quot; executed in 4s, 171 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ElasticIpAddressAssociation from aws                             │
├─────────────────────────────────────────────────────────────────────────┤
│ name: eip-attach::eip::web-server-ec2-example                           │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   InstanceId: i-05270666d18a60c37                                       │
│   AllocationId: eipalloc-0084f3b737b18e237                              │
│   AssociationId: eipassoc-041bc14e6cefaadb6                             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├──────────────────────────────────┬─────────────────────────────────────┤
│ EC2::ElasticIpAddressAssociation │ eip-attach::eip::web-server-ec2-ex… │
└──────────────────────────────────┴─────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EC2::ElasticIpAddressAssociation" executed in 4s, 171 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

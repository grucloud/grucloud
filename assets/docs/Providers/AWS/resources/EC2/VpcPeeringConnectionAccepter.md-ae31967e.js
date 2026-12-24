// docs/Providers/AWS/resources/EC2/VpcPeeringConnectionAccepter.md
var frontmatter = {
	"id": "VpcPeeringConnectionAccepter",
	"title": "Vpc Peering Connection Accepter"
};
var toc = { "children": [
	{
		"value": "Sample",
		"id": "sample",
		"level": 3,
		"children": []
	},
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
var contentHtml = `<h1 id="vpc-peering-connection-accepter">Vpc Peering Connection Accepter</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#PeeringConnections:">Vpc Peering Connection Accepter</a></p>
<h3 id="sample">Sample</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcPeeringConnectionAccepter&quot;,
    group: &quot;EC2&quot;,
    dependencies: ({}) => ({
      vpcPeeringConnection: &quot;vpc-peering::my-vpc::vpc-peer&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcPeeringConnectionAccepter"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpcPeeringConnection</span>: <span class="hljs-string">"vpc-peering::my-vpc::vpc-peer"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EC2/Vpc/vpc-peering">vpc-peering</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/acceptvpcpeeringconnectioncommandinput.html">AcceptVpcPeeringConnectionCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./VpcPeeringConnection.md">Vpc Peering Connection</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VpcPeeringConnectionAccepter
" style="position: relative;">gc l -t EC2::VpcPeeringConnectionAccepter
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcPeeringConnectionAccepter from aws-secondary                                 │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-peering-accepter::vpc-peering::my-vpc::vpc-peer                              │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   AccepterVpcInfo:                                                                     │
│     CidrBlock: 10.1.0.0/16                                                             │
│     CidrBlockSet:                                                                      │
│       - CidrBlock: 10.1.0.0/16                                                         │
│     OwnerId: 840541460064                                                              │
│     PeeringOptions:                                                                    │
│       AllowDnsResolutionFromRemoteVpc: false                                           │
│       AllowEgressFromLocalClassicLinkToRemoteVpc: false                                │
│       AllowEgressFromLocalVpcToRemoteClassicLink: false                                │
│     VpcId: vpc-0dbe3000cd501841f                                                       │
│     Region: us-west-2                                                                  │
│   RequesterVpcInfo:                                                                    │
│     CidrBlock: 10.0.0.0/16                                                             │
│     CidrBlockSet:                                                                      │
│       - CidrBlock: 10.0.0.0/16                                                         │
│     OwnerId: 840541460064                                                              │
│     PeeringOptions:                                                                    │
│       AllowDnsResolutionFromRemoteVpc: false                                           │
│       AllowEgressFromLocalClassicLinkToRemoteVpc: false                                │
│       AllowEgressFromLocalVpcToRemoteClassicLink: false                                │
│     VpcId: vpc-07177689fb2b89baa                                                       │
│     Region: us-east-1                                                                  │
│   Status:                                                                              │
│     Code: active                                                                       │
│     Message: Active                                                                    │
│   Tags: []                                                                             │
│   VpcPeeringConnectionId: pcx-0e7232624e04c731f                                        │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────┘
Provider: aws-secondary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                                         │
├───────────────────────────────────┬───────────────────────────────────────────────────┤
│ EC2::VpcPeeringConnectionAccepter │ vpc-peering-accepter::vpc-peering::my-vpc::vpc-p… │
└───────────────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t EC2::VpcPeeringConnectionAccepter&quot; executed in 7s, 104 MB
" style="position: relative;">Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 3/3
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcPeeringConnectionAccepter from aws-secondary                                 │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-peering-accepter::vpc-peering::my-vpc::vpc-peer                              │
│ managedByUs: Yes                                                                       │
│ live:                                                                                  │
│   AccepterVpcInfo:                                                                     │
│     CidrBlock: 10.1.0.0/16                                                             │
│     CidrBlockSet:                                                                      │
│       - CidrBlock: 10.1.0.0/16                                                         │
│     OwnerId: 840541460064                                                              │
│     PeeringOptions:                                                                    │
│       AllowDnsResolutionFromRemoteVpc: false                                           │
│       AllowEgressFromLocalClassicLinkToRemoteVpc: false                                │
│       AllowEgressFromLocalVpcToRemoteClassicLink: false                                │
│     VpcId: vpc-0dbe3000cd501841f                                                       │
│     Region: us-west-2                                                                  │
│   RequesterVpcInfo:                                                                    │
│     CidrBlock: 10.0.0.0/16                                                             │
│     CidrBlockSet:                                                                      │
│       - CidrBlock: 10.0.0.0/16                                                         │
│     OwnerId: 840541460064                                                              │
│     PeeringOptions:                                                                    │
│       AllowDnsResolutionFromRemoteVpc: false                                           │
│       AllowEgressFromLocalClassicLinkToRemoteVpc: false                                │
│       AllowEgressFromLocalVpcToRemoteClassicLink: false                                │
│     VpcId: vpc-07177689fb2b89baa                                                       │
│     Region: us-east-1                                                                  │
│   Status:                                                                              │
│     Code: active                                                                       │
│     Message: Active                                                                    │
│   Tags: []                                                                             │
│   VpcPeeringConnectionId: pcx-0e7232624e04c731f                                        │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────┘
Provider: aws-secondary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                                         │
├───────────────────────────────────┬───────────────────────────────────────────────────┤
│ EC2::VpcPeeringConnectionAccepter │ vpc-peering-accepter::vpc-peering::my-vpc::vpc-p… │
└───────────────────────────────────┴───────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t EC2::VpcPeeringConnectionAccepter" executed in 7s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

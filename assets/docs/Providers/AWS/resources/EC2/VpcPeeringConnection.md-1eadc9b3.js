// docs/Providers/AWS/resources/EC2/VpcPeeringConnection.md
var frontmatter = {
	"id": "VpcPeeringConnection",
	"title": "Vpc Peering Connection"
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
var contentHtml = `<h1 id="vpc-peering-connection">Vpc Peering Connection</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#PeeringConnections:">Vpc Peering Connection</a></p>
<h3 id="sample">Sample</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpcPeeringConnection&quot;,
    group: &quot;EC2&quot;,
    properties: ({ config }) => ({
      AccepterVpcInfo: {
        CidrBlock: &quot;10.1.0.0/16&quot;,
        CidrBlockSet: [
          {
            CidrBlock: &quot;10.1.0.0/16&quot;,
          },
        ],
        OwnerId: \`\${config.accountId()}\`,
        PeeringOptions: {
          AllowDnsResolutionFromRemoteVpc: false,
          AllowEgressFromLocalClassicLinkToRemoteVpc: false,
          AllowEgressFromLocalVpcToRemoteClassicLink: false,
        },
        Region: config.regionSecondary,
      },
      RequesterVpcInfo: {
        OwnerId: \`\${config.accountId()}\`,
        Region: config.region,
      },
    }),
    dependencies: ({}) => ({
      vpc: &quot;my-vpc&quot;,
      vpcPeer: &quot;vpc-peer&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpcPeeringConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">AccepterVpcInfo</span>: {
        <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.1.0.0/16"</span>,
        <span class="hljs-title class_">CidrBlockSet</span>: [
          {
            <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.1.0.0/16"</span>,
          },
        ],
        <span class="hljs-title class_">OwnerId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
        <span class="hljs-title class_">PeeringOptions</span>: {
          <span class="hljs-title class_">AllowDnsResolutionFromRemoteVpc</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-title class_">AllowEgressFromLocalClassicLinkToRemoteVpc</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-title class_">AllowEgressFromLocalVpcToRemoteClassicLink</span>: <span class="hljs-literal">false</span>,
        },
        <span class="hljs-title class_">Region</span>: config.<span class="hljs-property">regionSecondary</span>,
      },
      <span class="hljs-title class_">RequesterVpcInfo</span>: {
        <span class="hljs-title class_">OwnerId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
        <span class="hljs-title class_">Region</span>: config.<span class="hljs-property">region</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">vpc</span>: <span class="hljs-string">"my-vpc"</span>,
      <span class="hljs-attr">vpcPeer</span>: <span class="hljs-string">"vpc-peer"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpcpeeringconnectioncommandinput.html">CreateVpcPeeringConnectionCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Vpc.md">Vpc</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VpcPeeringConnectionAccepter.md">VpcPeeringConnectionAccepter</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VpcPeeringConnection
" style="position: relative;">gc l -t EC2::VpcPeeringConnection
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcPeeringConnection from aws-primary                                           │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-peering::my-vpc::vpc-peer                                                    │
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
│   Tags:                                                                                │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws-primary                                                               │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-project-name                                                             │
│       Value: vpc-peering                                                               │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│   VpcPeeringConnectionId: pcx-0e7232624e04c731f                                        │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                                           │
├───────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::VpcPeeringConnection │ vpc-peering::my-vpc::vpc-peer                             │
└───────────────────────────┴───────────────────────────────────────────────────────────┘
Provider: aws-secondary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                                         │
└───────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command &quot;gc l -t EC2::VpcPeeringConnection&quot; executed in 8s, 102 MB

" style="position: relative;">Listing resources on 2 providers: aws-primary, aws-secondary
✓ aws-primary us-east-1 regionA
  ✓ Initialising
  ✓ Listing 2/2
✓ aws-secondary us-west-2 regionB
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::VpcPeeringConnection from aws-primary                                           │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ name: vpc-peering::my-vpc::vpc-peer                                                    │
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
│   Tags:                                                                                │
│     - Key: gc-created-by-provider                                                      │
│       Value: aws-primary                                                               │
│     - Key: gc-managed-by                                                               │
│       Value: grucloud                                                                  │
│     - Key: gc-project-name                                                             │
│       Value: vpc-peering                                                               │
│     - Key: gc-stage                                                                    │
│       Value: dev                                                                       │
│   VpcPeeringConnectionId: pcx-0e7232624e04c731f                                        │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws-primary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-primary                                                                           │
├───────────────────────────┬───────────────────────────────────────────────────────────┤
│ EC2::VpcPeeringConnection │ vpc-peering::my-vpc::vpc-peer                             │
└───────────────────────────┴───────────────────────────────────────────────────────────┘
Provider: aws-secondary
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ aws-secondary                                                                         │
└───────────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 2 providers
Command "gc l -t EC2::VpcPeeringConnection" executed in 8s, 102 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

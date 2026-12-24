// docs/Providers/AWS/resources/EC2/Vpc.md
var frontmatter = {
	"id": "Vpc",
	"title": "Vpc"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Simple Vpc",
				"id": "simple-vpc",
				"level": 3,
				"children": []
			},
			{
				"value": "Vpc with Tags",
				"id": "vpc-with-tags",
				"level": 3,
				"children": []
			},
			{
				"value": "Vpc with DnsHostnames and DnsSupport",
				"id": "vpc-with-dns-hostnames-and-dns-support",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Code Examples",
		"id": "code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 2,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vpc">Vpc</h1>
<p>Provide a Virtual Private Cloud:</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-vpc">Simple Vpc</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Vpc&quot;,
    group: &quot;EC2&quot;,
    name: &quot;Vpc&quot;,
    properties: ({}) => ({
      CidrBlock: &quot;10.0.0.0/16&quot;,
      DnsHostnames: true,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
      <span class="hljs-title class_">DnsHostnames</span>: <span class="hljs-literal">true</span>,
    }),
  },
];
</code></pre>
<h3 id="vpc-with-tags">Vpc with Tags</h3>
<pre><code class="language-js hljs" data-code="const clusterName = &quot;cluster&quot;;

exports.createResources = () => [
  {
    type: &quot;Vpc&quot;,
    group: &quot;EC2&quot;,
    name: &quot;Vpc&quot;,
    properties: ({}) => ({
      CidrBlock: &quot;10.0.0.0/16&quot;,
      DnsHostnames: true,
      Tags: [{ Key: \`kubernetes.io/cluster/\${clusterName}\`, Value: &quot;shared&quot; }],
    }),
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> clusterName = <span class="hljs-string">"cluster"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.0.0.0/16"</span>,
      <span class="hljs-title class_">DnsHostnames</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">Tags</span>: [{ <span class="hljs-title class_">Key</span>: <span class="hljs-string">\`kubernetes.io/cluster/<span class="hljs-subst">\${clusterName}</span>\`</span>, <span class="hljs-title class_">Value</span>: <span class="hljs-string">"shared"</span> }],
    }),
  },
];
</code></pre>
<h3 id="vpc-with-dns-hostnames-and-dns-support">Vpc with DnsHostnames and DnsSupport</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Vpc&quot;,
    group: &quot;EC2&quot;,
    name: &quot;Vpc&quot;,
    properties: ({}) => ({
      DnsHostnames: true,
      DnsSupport: true,
      CidrBlock: &quot;10.1.0.0/16&quot;,
    }),
  },
];

const vpc = provider.EC2.makeVpc({
  name: &quot;vpc&quot;,
  properties: () => ({
    DnsHostnames: true,
    DnsSupport: true,
    CidrBlock: &quot;10.1.0.0/16&quot;,
  }),
});
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"Vpc"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DnsHostnames</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">DnsSupport</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.1.0.0/16"</span>,
    }),
  },
];

<span class="hljs-keyword">const</span> vpc = provider.<span class="hljs-property">EC2</span>.<span class="hljs-title function_">makeVpc</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"vpc"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-title class_">DnsHostnames</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-title class_">DnsSupport</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-title class_">CidrBlock</span>: <span class="hljs-string">"10.1.0.0/16"</span>,
  }),
});
</code></pre>
<h2 id="code-examples">Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc/resources.js">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createvpccommandinput.html">CreateVpcCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CodeBuild/Project.md">CodeBuild Project</a></li>
<li><a href="../EC2/ClientVpnEndpoint.md">EC2 Client Vpn Endpoint</a></li>
<li><a href="./DhcpOptionsAssociation.md">EC2 Dhcp Options Association</a></li>
<li><a href="./FlowLogs.md">EC2 Flow Logs</a></li>
<li><a href="./InternetGatewayAttachment.md">EC2 Internet Gateway Attachment</a></li>
<li><a href="./SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="./Subnet.md">EC2 Subnet</a></li>
<li><a href="./VpnGatewayAttachment.md">EC2 Vpn Gateway Attachment</a></li>
<li><a href="./VpcPeeringConnection.md">EC2 Vpc Peering Connection</a></li>
<li><a href="../NetworkManager/VpcAttachment.md">NetworkManager VpcAttachment</a></li>
<li><a href="../Route53/HostedZone.md">Route53 HostedZone</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the vpcs with the <em>Vpc</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Vpc
" style="position: relative;">gc list -t Vpc
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Vpc from aws                                                    │
├────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default                                                      │
│ managedByUs: NO                                                        │
│ live:                                                                  │
│   CidrBlock: 172.31.0.0/16                                             │
│   DhcpOptionsId: dopt-036a6462c18e0cce0                                │
│   State: available                                                     │
│   VpcId: vpc-0860f958ca006c083                                         │
│   OwnerId: 548529576214                                                │
│   InstanceTenancy: default                                             │
│   CidrBlockAssociationSet:                                             │
│     - AssociationId: vpc-cidr-assoc-0ee57c3c5e6485f3c                  │
│       CidrBlock: 172.31.0.0/16                                         │
│       CidrBlockState:                                                  │
│         State: associated                                              │
│   IsDefault: true                                                      │
│   DnsSupport: true                                                     │
│   DnsHostnames: true                                                   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├──────────┬────────────────────────────────────────────────────────────┤
│ EC2::Vpc │ vpc-default                                                │
└──────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Vpc&quot; executed in 4s, 173 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::Vpc from aws                                                    │
├────────────────────────────────────────────────────────────────────────┤
│ name: vpc-default                                                      │
│ managedByUs: NO                                                        │
│ live:                                                                  │
│   CidrBlock: 172.31.0.0/16                                             │
│   DhcpOptionsId: dopt-036a6462c18e0cce0                                │
│   State: available                                                     │
│   VpcId: vpc-0860f958ca006c083                                         │
│   OwnerId: 548529576214                                                │
│   InstanceTenancy: default                                             │
│   CidrBlockAssociationSet:                                             │
│     - AssociationId: vpc-cidr-assoc-0ee57c3c5e6485f3c                  │
│       CidrBlock: 172.31.0.0/16                                         │
│       CidrBlockState:                                                  │
│         State: associated                                              │
│   IsDefault: true                                                      │
│   DnsSupport: true                                                     │
│   DnsHostnames: true                                                   │
│                                                                        │
└────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────┐
│ aws                                                                   │
├──────────┬────────────────────────────────────────────────────────────┤
│ EC2::Vpc │ vpc-default                                                │
└──────────┴────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Vpc" executed in 4s, 173 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

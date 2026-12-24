// docs/Providers/AWS/resources/EC2/NatGateway.md
var frontmatter = {
	"id": "NatGateway",
	"title": "Nat Gateway"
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
var contentHtml = `<h1 id="nat-gateway">Nat Gateway</h1>
<p>Provides an <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html">Nat Gateway</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;NatGateway&quot;,
    group: &quot;EC2&quot;,
    name: &quot;nat-gateway&quot;,
    properties: ({}) => ({
      PrivateIpAddressIndex: 826,
    }),
    dependencies: () => ({
      subnet: &quot;subnet-public-a&quot;,
      eip: &quot;eip&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"NatGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"nat-gateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PrivateIpAddressIndex</span>: <span class="hljs-number">826</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"subnet-public-a"</span>,
      <span class="hljs-attr">eip</span>: <span class="hljs-string">"eip"</span>,
    }),
  },
];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/NatGateway/nat-gateway-private-ip">nat-gateway-private-ip</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/createnatgatewaycommandinput.html">CreateNatGatewayCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./ElasticIpAddress.md">ElasticIpAddress</a></li>
<li><a href="./Subnet.md">Subnet</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./RouteTable.md">RouteTable</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t NatGateway
" style="position: relative;">gc l -t NatGateway
</code></pre>
<pre><code class="language-sh hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────┐
│ 1 EC2::NatGateway from aws                                     │
├────────────────────────────────────────────────────────────────┤
│ name: nat-gateway                                              │
│ managedByUs: Yes                                               │
│ live:                                                          │
│   CreateTime: 2022-02-19T05:51:47.000Z                         │
│   NatGatewayAddresses:                                         │
│     - AllocationId: eipalloc-0f1ae0002f1d00a01                 │
│       NetworkInterfaceId: eni-0dae115001a68f8e0                │
│       PrivateIp: 192.168.17.249                                │
│       PublicIp: 54.162.250.104                                 │
│   NatGatewayId: nat-054c80ea67bbdea71                          │
│   State: available                                             │
│   SubnetId: subnet-0cffca87fe74ee14b                           │
│   VpcId: vpc-0e4bf3af536917eac                                 │
│   Tags:                                                        │
│     - Key: gc-created-by-provider                              │
│       Value: aws                                               │
│     - Key: gc-managed-by                                       │
│       Value: grucloud                                          │
│     - Key: gc-project-name                                     │
│       Value: @grucloud/example-aws-vpc                         │
│     - Key: gc-stage                                            │
│       Value: dev                                               │
│     - Key: Name                                                │
│       Value: nat-gateway                                       │
│   ConnectivityType: public                                     │
│                                                                │
└────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────┐
│ aws                                                           │
├─────────────────┬─────────────────────────────────────────────┤
│ EC2::NatGateway │ nat-gateway                                 │
└─────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NatGateway&quot; executed in 2s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────┐
│ 1 EC2::NatGateway from aws                                     │
├────────────────────────────────────────────────────────────────┤
│ name: nat-gateway                                              │
│ managedByUs: Yes                                               │
│ live:                                                          │
│   CreateTime: 2022-02-19T05:51:47.000Z                         │
│   NatGatewayAddresses:                                         │
│     - AllocationId: eipalloc-0f1ae0002f1d00a01                 │
│       NetworkInterfaceId: eni-0dae115001a68f8e0                │
│       PrivateIp: 192.168.17.249                                │
│       PublicIp: 54.162.250.104                                 │
│   NatGatewayId: nat-054c80ea67bbdea71                          │
│   State: available                                             │
│   SubnetId: subnet-0cffca87fe74ee14b                           │
│   VpcId: vpc-0e4bf3af536917eac                                 │
│   Tags:                                                        │
│     - Key: gc-created-by-provider                              │
│       Value: aws                                               │
│     - Key: gc-managed-by                                       │
│       Value: grucloud                                          │
│     - Key: gc-project-name                                     │
│       Value: @grucloud/example-aws-vpc                         │
│     - Key: gc-stage                                            │
│       Value: dev                                               │
│     - Key: Name                                                │
│       Value: nat-gateway                                       │
│   ConnectivityType: public                                     │
│                                                                │
└────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────┐
│ aws                                                           │
├─────────────────┬─────────────────────────────────────────────┤
│ EC2::NatGateway │ nat-gateway                                 │
└─────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NatGateway" executed in 2s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

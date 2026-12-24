// docs/Providers/AWS/resources/EC2/ElasticIpAddress.md
var frontmatter = {
	"id": "ElasticIpAddress",
	"title": "Elastic Ip Address"
};
var toc = { "children": [
	{
		"value": "Properties",
		"id": "properties",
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
var contentHtml = `<h1 id="elastic-ip-address">Elastic Ip Address</h1>
<p>Provides an <a href="https://console.aws.amazon.com/ec2/v2/home?#Addresses:">Elastic Ip Address</a> to be associated to an EC2 instance</p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ElasticIpAddress&quot;,
    group: &quot;EC2&quot;,
    name: &quot;eip&quot;,
    properties: ({}) => ({
      Tags: [
        {
          Key: &quot;mykey&quot;,
          Value: &quot;myvalue&quot;,
        },
      ],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ElasticIpAddress"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"eip"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Tags</span>: [
        {
          <span class="hljs-title class_">Key</span>: <span class="hljs-string">"mykey"</span>,
          <span class="hljs-title class_">Value</span>: <span class="hljs-string">"myvalue"</span>,
        },
      ],
    }),
  },
];
</code></pre>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/allocateaddresscommandinput.html">AllocateAddressCommandInput</a></li>
</ul>
<h3 id="examples">Examples</h3>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2/resources.js">simple example</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/Instance/ec2-vpc/resources.js">example with internet gateway and routing table</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/dns-record-ip-address">ip address dns record</a></p>
</li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./ElasticIpAddressAssociation.md">EC2 Elastic Ip Address Association</a></li>
<li><a href="./NatGateway.md">EC2 Nat Gateway</a></li>
<li><a href="../GlobalAccelerator/EndpointGroup.md">GlobalAccelerator Endpoint Group</a></li>
<li><a href="../Route53/Record.md">Route53 Record</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List only the elastic IP address with the <em>ElasticIpAddress</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ElasticIpAddress
" style="position: relative;">gc l -t ElasticIpAddress
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ElasticIpAddress from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: eip                                                               │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   InstanceId: i-079dbd606096303f2                                       │
│   PublicIp: 3.228.154.164                                               │
│   AllocationId: eipalloc-0993474ac0c7bf743                              │
│   AssociationId: eipassoc-0faab88f5a5103704                             │
│   Domain: vpc                                                           │
│   NetworkInterfaceId: eni-092b69907be24f463                             │
│   NetworkInterfaceOwnerId: 840541460064                                 │
│   PrivateIpAddress: 172.31.92.153                                       │
│   Tags:                                                                 │
│     - Key: gc-created-by-provider                                       │
│       Value: aws                                                        │
│     - Key: gc-managed-by                                                │
│       Value: grucloud                                                   │
│     - Key: gc-project-name                                              │
│       Value: @grucloud/example-aws-ec2                                  │
│     - Key: gc-stage                                                     │
│       Value: dev                                                        │
│     - Key: Name                                                         │
│       Value: eip                                                        │
│   PublicIpv4Pool: amazon                                                │
│   NetworkBorderGroup: us-east-1                                         │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ EC2::ElasticIpAddress │ eip                                            │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t ElasticIpAddress&quot; executed in 6s, 164 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::ElasticIpAddress from aws                                        │
├─────────────────────────────────────────────────────────────────────────┤
│ name: eip                                                               │
│ managedByUs: Yes                                                        │
│ live:                                                                   │
│   InstanceId: i-079dbd606096303f2                                       │
│   PublicIp: 3.228.154.164                                               │
│   AllocationId: eipalloc-0993474ac0c7bf743                              │
│   AssociationId: eipassoc-0faab88f5a5103704                             │
│   Domain: vpc                                                           │
│   NetworkInterfaceId: eni-092b69907be24f463                             │
│   NetworkInterfaceOwnerId: 840541460064                                 │
│   PrivateIpAddress: 172.31.92.153                                       │
│   Tags:                                                                 │
│     - Key: gc-created-by-provider                                       │
│       Value: aws                                                        │
│     - Key: gc-managed-by                                                │
│       Value: grucloud                                                   │
│     - Key: gc-project-name                                              │
│       Value: @grucloud/example-aws-ec2                                  │
│     - Key: gc-stage                                                     │
│       Value: dev                                                        │
│     - Key: Name                                                         │
│       Value: eip                                                        │
│   PublicIpv4Pool: amazon                                                │
│   NetworkBorderGroup: us-east-1                                         │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├───────────────────────┬────────────────────────────────────────────────┤
│ EC2::ElasticIpAddress │ eip                                            │
└───────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t ElasticIpAddress" executed in 6s, 164 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

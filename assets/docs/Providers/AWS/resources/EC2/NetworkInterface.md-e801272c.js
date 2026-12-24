// docs/Providers/AWS/resources/EC2/NetworkInterface.md
var frontmatter = {
	"id": "NetworkInterface",
	"title": "Network Interface"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="network-interface">Network Interface</h1>
<p>Provides a <a href="https://console.aws.amazon.com/ec2/v2/home?#NIC:">Network Interface</a>.</p>
<h2 id="example">Example</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;NetworkInterface&quot;,
    group: &quot;EC2&quot;,
    name: &quot;eni::machine&quot;,
    readOnly: true,
    properties: ({}) => ({
      Description: &quot;&quot;,
    }),
    dependencies: ({}) => ({
      instance: &quot;machine&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"NetworkInterface"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EC2"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"eni::machine"</span>,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">""</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">instance</span>: <span class="hljs-string">"machine"</span>,
    }),
  },
];
</code></pre>
<h2 id="examples">Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/flow-logs/flow-logs-interface">flow log on interface</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./FlowLogs.md">EC2 Flow Logs</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>List all of the network interfaces with the <em>NetworkInterface</em> filter:</p>
<pre><code class="language-sh hljs" data-code="gc l -t NetworkInterface
" style="position: relative;">gc l -t NetworkInterface
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::NetworkInterface from aws                                              │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: eni-0a2e8a52d774d4d9a                                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   Attachment:                                                                 │
│     AttachTime: 2022-07-13T13:44:07.000Z                                      │
│     AttachmentId: eni-attach-0bf82d13a487e7e3b                                │
│     DeleteOnTermination: true                                                 │
│     DeviceIndex: 0                                                            │
│     NetworkCardIndex: 0                                                       │
│     InstanceId: i-036f5b7618c50b69b                                           │
│     InstanceOwnerId: 840541460064                                             │
│     Status: attached                                                          │
│   AvailabilityZone: us-east-1a                                                │
│   Description:                                                                │
│   Groups:                                                                     │
│     - GroupName: default                                                      │
│       GroupId: sg-09c85eaa6c8ec06f0                                           │
│   InterfaceType: interface                                                    │
│   Ipv6Addresses: []                                                           │
│   MacAddress: 0a:9f:1a:fd:be:51                                               │
│   NetworkInterfaceId: eni-0a2e8a52d774d4d9a                                   │
│   OwnerId: 840541460064                                                       │
│   PrivateDnsName: ip-10-0-5-47.ec2.internal                                   │
│   PrivateIpAddress: 10.0.5.47                                                 │
│   PrivateIpAddresses:                                                         │
│     -                                                                         │
│       Primary: true                                                           │
│       PrivateDnsName: ip-10-0-5-47.ec2.internal                               │
│       PrivateIpAddress: 10.0.5.47                                             │
│   RequesterManaged: false                                                     │
│   SourceDestCheck: true                                                       │
│   Status: in-use                                                              │
│   SubnetId: subnet-0909dd70b217a9be2                                          │
│   TagSet: []                                                                  │
│   VpcId: vpc-0135cdb6be36937e8                                                │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├───────────────────────┬──────────────────────────────────────────────────────┤
│ EC2::NetworkInterface │ eni-0a2e8a52d774d4d9a                                │
└───────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t NetworkInterface&quot; executed in 4s, 111 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 EC2::NetworkInterface from aws                                              │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: eni-0a2e8a52d774d4d9a                                                   │
│ managedByUs: NO                                                               │
│ live:                                                                         │
│   Attachment:                                                                 │
│     AttachTime: 2022-07-13T13:44:07.000Z                                      │
│     AttachmentId: eni-attach-0bf82d13a487e7e3b                                │
│     DeleteOnTermination: true                                                 │
│     DeviceIndex: 0                                                            │
│     NetworkCardIndex: 0                                                       │
│     InstanceId: i-036f5b7618c50b69b                                           │
│     InstanceOwnerId: 840541460064                                             │
│     Status: attached                                                          │
│   AvailabilityZone: us-east-1a                                                │
│   Description:                                                                │
│   Groups:                                                                     │
│     - GroupName: default                                                      │
│       GroupId: sg-09c85eaa6c8ec06f0                                           │
│   InterfaceType: interface                                                    │
│   Ipv6Addresses: []                                                           │
│   MacAddress: 0a:9f:1a:fd:be:51                                               │
│   NetworkInterfaceId: eni-0a2e8a52d774d4d9a                                   │
│   OwnerId: 840541460064                                                       │
│   PrivateDnsName: ip-10-0-5-47.ec2.internal                                   │
│   PrivateIpAddress: 10.0.5.47                                                 │
│   PrivateIpAddresses:                                                         │
│     -                                                                         │
│       Primary: true                                                           │
│       PrivateDnsName: ip-10-0-5-47.ec2.internal                               │
│       PrivateIpAddress: 10.0.5.47                                             │
│   RequesterManaged: false                                                     │
│   SourceDestCheck: true                                                       │
│   Status: in-use                                                              │
│   SubnetId: subnet-0909dd70b217a9be2                                          │
│   TagSet: []                                                                  │
│   VpcId: vpc-0135cdb6be36937e8                                                │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├───────────────────────┬──────────────────────────────────────────────────────┤
│ EC2::NetworkInterface │ eni-0a2e8a52d774d4d9a                                │
└───────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t NetworkInterface" executed in 4s, 111 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/GlobalAccelerator/Accelerator.md
var frontmatter = {
	"id": "Accelerator",
	"title": "Accelerator"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "Dependencies",
		"id": "dependencies",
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
		"value": "Full Examples",
		"id": "full-examples",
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
var contentHtml = `<h1 id="accelerator">Accelerator</h1>
<p>Manages a <a href="https://us-west-2.console.aws.amazon.com/globalaccelerator/home">GlobalAccelerator Accelerator</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Accelerator&quot;,
    group: &quot;GlobalAccelerator&quot;,
    properties: ({}) => ({
      AcceleratorAttributes: {
        FlowLogsEnabled: false,
      },
      IpAddressType: &quot;IPV4&quot;,
      Name: &quot;my-accelerator&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Accelerator"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"GlobalAccelerator"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">AcceleratorAttributes</span>: {
        <span class="hljs-title class_">FlowLogsEnabled</span>: <span class="hljs-literal">false</span>,
      },
      <span class="hljs-title class_">IpAddressType</span>: <span class="hljs-string">"IPV4"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-accelerator"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-global-accelerator/interfaces/createacceleratorcommandinput.html">CreateAcceleratorCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Listener.md">GlobalAccelerator Listener</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-loadbalancer">global-accelerator load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ip-address">global-accelerator ip address</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ec2-instance">global-accelerator ec2 instance</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t GlobalAccelerator::Accelerator
" style="position: relative;">gc l -t GlobalAccelerator::Accelerator
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::Accelerator from aws                                       │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator                                                            │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   AcceleratorAttributes:                                                        │
│     FlowLogsEnabled: false                                                      │
│   AcceleratorArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006… │
│   CreatedTime: 2022-10-24T20:59:55.000Z                                         │
│   DnsName: a9fcda254ab159353.awsglobalaccelerator.com                           │
│   Enabled: true                                                                 │
│   IpAddressType: IPV4                                                           │
│   IpSets:                                                                       │
│     - IpAddresses:                                                              │
│         - &quot;75.2.88.204&quot;                                                         │
│         - &quot;99.83.128.136&quot;                                                       │
│       IpFamily: IPv4                                                            │
│   LastModifiedTime: 2022-10-24T21:00:51.000Z                                    │
│   Name: my-accelerator                                                          │
│   Status: DEPLOYED                                                              │
│   Tags:                                                                         │
│     - Key: gc-created-by-provider                                               │
│       Value: aws                                                                │
│     - Key: gc-managed-by                                                        │
│       Value: grucloud                                                           │
│     - Key: gc-project-name                                                      │
│       Value: global-accelerator-simple                                          │
│     - Key: gc-stage                                                             │
│       Value: dev                                                                │
│     - Key: Name                                                                 │
│       Value: my-accelerator                                                     │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├────────────────────────────────┬───────────────────────────────────────────────┤
│ GlobalAccelerator::Accelerator │ my-accelerator                                │
└────────────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t GlobalAccelerator::Accelerator&quot; executed in 5s, 102 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::Accelerator from aws                                       │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator                                                            │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   AcceleratorAttributes:                                                        │
│     FlowLogsEnabled: false                                                      │
│   AcceleratorArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006… │
│   CreatedTime: 2022-10-24T20:59:55.000Z                                         │
│   DnsName: a9fcda254ab159353.awsglobalaccelerator.com                           │
│   Enabled: true                                                                 │
│   IpAddressType: IPV4                                                           │
│   IpSets:                                                                       │
│     - IpAddresses:                                                              │
│         - "75.2.88.204"                                                         │
│         - "99.83.128.136"                                                       │
│       IpFamily: IPv4                                                            │
│   LastModifiedTime: 2022-10-24T21:00:51.000Z                                    │
│   Name: my-accelerator                                                          │
│   Status: DEPLOYED                                                              │
│   Tags:                                                                         │
│     - Key: gc-created-by-provider                                               │
│       Value: aws                                                                │
│     - Key: gc-managed-by                                                        │
│       Value: grucloud                                                           │
│     - Key: gc-project-name                                                      │
│       Value: global-accelerator-simple                                          │
│     - Key: gc-stage                                                             │
│       Value: dev                                                                │
│     - Key: Name                                                                 │
│       Value: my-accelerator                                                     │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├────────────────────────────────┬───────────────────────────────────────────────┤
│ GlobalAccelerator::Accelerator │ my-accelerator                                │
└────────────────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t GlobalAccelerator::Accelerator" executed in 5s, 102 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

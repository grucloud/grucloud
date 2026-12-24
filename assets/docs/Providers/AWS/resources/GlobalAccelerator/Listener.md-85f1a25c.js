// docs/Providers/AWS/resources/GlobalAccelerator/Listener.md
var frontmatter = {
	"id": "Listener",
	"title": "Listener"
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
var contentHtml = `<h1 id="listener">Listener</h1>
<p>Manages a <a href="https://us-west-2.console.aws.amazon.com/globalaccelerator/home">GlobalAccelerator Listener</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Listener&quot;,
    group: &quot;GlobalAccelerator&quot;,
    properties: ({}) => ({
      PortRanges: [
        {
          FromPort: 443,
          ToPort: 443,
        },
      ],
      Protocol: &quot;TCP&quot;,
      AcceleratorName: &quot;my-accelerator&quot;,
    }),
    dependencies: ({}) => ({
      accelerator: &quot;my-accelerator&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Listener"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"GlobalAccelerator"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PortRanges</span>: [
        {
          <span class="hljs-title class_">FromPort</span>: <span class="hljs-number">443</span>,
          <span class="hljs-title class_">ToPort</span>: <span class="hljs-number">443</span>,
        },
      ],
      <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"TCP"</span>,
      <span class="hljs-title class_">AcceleratorName</span>: <span class="hljs-string">"my-accelerator"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">accelerator</span>: <span class="hljs-string">"my-accelerator"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-global-accelerator/interfaces/createendpointgroupcommandinput.html">CreateListenerCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Accelerator.md">GlobalAccelerator Accelerator</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./EndpointGroup.md">GlobalAccelerator EndpointGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-loadbalancer">global-accelerator load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ip-address">global-accelerator ip address</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ec2-instance">global-accelerator ec2 instance</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t GlobalAccelerator::Listener
" style="position: relative;">gc l -t GlobalAccelerator::Listener
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::Listener from aws                                          │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator::TCP::443::443                                             │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ClientAffinity: NONE                                                          │
│   ListenerArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006-80… │
│   PortRanges:                                                                   │
│     - FromPort: 443                                                             │
│       ToPort: 443                                                               │
│   Protocol: TCP                                                                 │
│   AcceleratorArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006… │
│   AcceleratorName: my-accelerator                                               │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├─────────────────────────────┬──────────────────────────────────────────────────┤
│ GlobalAccelerator::Listener │ my-accelerator::TCP::443::443                    │
└─────────────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t GlobalAccelerator::Listener&quot; executed in 5s, 104 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::Listener from aws                                          │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator::TCP::443::443                                             │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   ClientAffinity: NONE                                                          │
│   ListenerArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006-80… │
│   PortRanges:                                                                   │
│     - FromPort: 443                                                             │
│       ToPort: 443                                                               │
│   Protocol: TCP                                                                 │
│   AcceleratorArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006… │
│   AcceleratorName: my-accelerator                                               │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├─────────────────────────────┬──────────────────────────────────────────────────┤
│ GlobalAccelerator::Listener │ my-accelerator::TCP::443::443                    │
└─────────────────────────────┴──────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t GlobalAccelerator::Listener" executed in 5s, 104 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

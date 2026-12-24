// docs/Providers/AWS/resources/GlobalAccelerator/EndpointGroup.md
var frontmatter = {
	"id": "EndpointGroup",
	"title": "Endpoint Group"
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
var contentHtml = `<h1 id="endpoint-group">Endpoint Group</h1>
<p>Manages a <a href="https://us-west-2.console.aws.amazon.com/globalaccelerator/home">GlobalAccelerator Endpoint Group</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EndpointGroup&quot;,
    group: &quot;GlobalAccelerator&quot;,
    properties: ({ getId }) => ({
      EndpointConfigurations: [
        {
          ClientIPPreservationEnabled: true,
          EndpointId: \`\${getId({
            type: &quot;LoadBalancer&quot;,
            group: &quot;ElasticLoadBalancingV2&quot;,
            name: &quot;my-alb&quot;,
          })}\`,
          Weight: 128,
        },
      ],
      EndpointGroupRegion: &quot;us-east-1&quot;,
      HealthCheckIntervalSeconds: 30,
      HealthCheckPort: 443,
      HealthCheckProtocol: &quot;TCP&quot;,
      ThresholdCount: 3,
      TrafficDialPercentage: 100,
      AcceleratorName: &quot;my-accelerator&quot;,
    }),
    dependencies: ({}) => ({
      listener: &quot;my-accelerator::TCP::443::443&quot;,
      loadBalancers: [&quot;my-alb&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EndpointGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"GlobalAccelerator"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">EndpointConfigurations</span>: [
        {
          <span class="hljs-title class_">ClientIPPreservationEnabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-title class_">EndpointId</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"LoadBalancer"</span>,
            group: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
            name: <span class="hljs-string">"my-alb"</span>,
          })}</span>\`</span>,
          <span class="hljs-title class_">Weight</span>: <span class="hljs-number">128</span>,
        },
      ],
      <span class="hljs-title class_">EndpointGroupRegion</span>: <span class="hljs-string">"us-east-1"</span>,
      <span class="hljs-title class_">HealthCheckIntervalSeconds</span>: <span class="hljs-number">30</span>,
      <span class="hljs-title class_">HealthCheckPort</span>: <span class="hljs-number">443</span>,
      <span class="hljs-title class_">HealthCheckProtocol</span>: <span class="hljs-string">"TCP"</span>,
      <span class="hljs-title class_">ThresholdCount</span>: <span class="hljs-number">3</span>,
      <span class="hljs-title class_">TrafficDialPercentage</span>: <span class="hljs-number">100</span>,
      <span class="hljs-title class_">AcceleratorName</span>: <span class="hljs-string">"my-accelerator"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">listener</span>: <span class="hljs-string">"my-accelerator::TCP::443::443"</span>,
      <span class="hljs-attr">loadBalancers</span>: [<span class="hljs-string">"my-alb"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-global-accelerator/interfaces/createendpointgroupcommandinput.html">CreateEndpointGroupCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Listener.md">GlobalAccelerator Listener</a></li>
<li><a href="../ElasticLoadBalancingV2/LoadBalancer.md">ElasticLoadBalancingV2 Load Balancer</a></li>
<li><a href="../EC2/ElasticIpAddress.md">EC2 Elastic Ip Address</a></li>
<li><a href="../EC2/Instance.md">EC2 Instance</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-loadbalancer">global-accelerator load balancer</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ip-address">global-accelerator ip address</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/GlobalAccelerator/global-accelerator-ec2-instance">global-accelerator ec2 instance</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t GlobalAccelerator::EndpointGroup
" style="position: relative;">gc l -t GlobalAccelerator::EndpointGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::EndpointGroup from aws                                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator::TCP::443::443::us-east-1                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   EndpointConfigurations:                                                       │
│     - ClientIPPreservationEnabled: true                                         │
│       EndpointId: arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbala… │
│       HealthState: UNHEALTHY                                                    │
│       Weight: 128                                                               │
│   EndpointGroupArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca0… │
│   EndpointGroupRegion: us-east-1                                                │
│   HealthCheckIntervalSeconds: 30                                                │
│   HealthCheckPort: 443                                                          │
│   HealthCheckProtocol: TCP                                                      │
│   ThresholdCount: 3                                                             │
│   TrafficDialPercentage: 100                                                    │
│   ListenerArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006-80… │
│   AcceleratorName: my-accelerator                                               │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├──────────────────────────────────┬─────────────────────────────────────────────┤
│ GlobalAccelerator::EndpointGroup │ my-accelerator::TCP::443::443::us-east-1    │
└──────────────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t GlobalAccelerator::EndpointGroup&quot; executed in 7s, 99 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalAccelerator::EndpointGroup from aws                                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│ name: my-accelerator::TCP::443::443::us-east-1                                  │
│ managedByUs: Yes                                                                │
│ live:                                                                           │
│   EndpointConfigurations:                                                       │
│     - ClientIPPreservationEnabled: true                                         │
│       EndpointId: arn:aws:elasticloadbalancing:us-east-1:840541460064:loadbala… │
│       HealthState: UNHEALTHY                                                    │
│       Weight: 128                                                               │
│   EndpointGroupArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca0… │
│   EndpointGroupRegion: us-east-1                                                │
│   HealthCheckIntervalSeconds: 30                                                │
│   HealthCheckPort: 443                                                          │
│   HealthCheckProtocol: TCP                                                      │
│   ThresholdCount: 3                                                             │
│   TrafficDialPercentage: 100                                                    │
│   ListenerArn: arn:aws:globalaccelerator::840541460064:accelerator/b5bca006-80… │
│   AcceleratorName: my-accelerator                                               │
│                                                                                 │
└─────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                            │
├──────────────────────────────────┬─────────────────────────────────────────────┤
│ GlobalAccelerator::EndpointGroup │ my-accelerator::TCP::443::443::us-east-1    │
└──────────────────────────────────┴─────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t GlobalAccelerator::EndpointGroup" executed in 7s, 99 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

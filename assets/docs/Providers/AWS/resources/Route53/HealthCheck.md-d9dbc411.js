// docs/Providers/AWS/resources/Route53/HealthCheck.md
var frontmatter = {
	"id": "HealthCheck",
	"title": "Health Check"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "HTTP check",
			"id": "http-check",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="health-check">Health Check</h1>
<p>Provides <a href="https://console.aws.amazon.com/route53/healthchecks/home#">Route53 Health Check</a></p>
<h2 id="examples">Examples</h2>
<h3 id="http-check">HTTP check</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HealthCheck&quot;,
    group: &quot;Route53&quot;,
    properties: ({}) => ({
      HealthCheckConfig: {
        Port: 80,
        Type: &quot;HTTP&quot;,
        FullyQualifiedDomainName: &quot;healthcheck.grucloud.org&quot;,
      },
      HealthCheckVersion: 1,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HealthCheck"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">HealthCheckConfig</span>: {
        <span class="hljs-title class_">Port</span>: <span class="hljs-number">80</span>,
        <span class="hljs-title class_">Type</span>: <span class="hljs-string">"HTTP"</span>,
        <span class="hljs-title class_">FullyQualifiedDomainName</span>: <span class="hljs-string">"healthcheck.grucloud.org"</span>,
      },
      <span class="hljs-title class_">HealthCheckVersion</span>: <span class="hljs-number">1</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53/health-check">health-check simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/aws-samples/aws-route53-recovery-control-config">aws-samples aws-route53-recovery-control-config</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route-53/interfaces/createhealthcheckcommandinput.html">CreateHealthCheckCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch Metric Alarm</a></li>
<li><a href="../Route53RecoveryControlConfig/RoutingControl.md">Route53RecoveryControlConfig Routing Control</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Record.md">Route53 Record</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch Alarm</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the route53 health checks with the <strong>Route53::HealthCheck</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53::HealthCheck
" style="position: relative;">gc list -t Route53::HealthCheck
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 Route53::HealthCheck from aws                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: heathcheck::HTTP::healthcheck.grucloud.org                      │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   Id: d367787b-ade5-4e32-a2d5-a689f5ddd615                            │
│   CallerReference: grucloud-d7f1133e-80d4-46a0-9dbf-a2e836f94dc2      │
│   HealthCheckConfig:                                                  │
│     Port: 80                                                          │
│     Type: HTTP                                                        │
│     FullyQualifiedDomainName: healthcheck.grucloud.org                │
│     RequestInterval: 30                                               │
│     FailureThreshold: 3                                               │
│     MeasureLatency: false                                             │
│     Inverted: false                                                   │
│     Disabled: false                                                   │
│     EnableSNI: false                                                  │
│   HealthCheckVersion: 1                                               │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: health-check                                             │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: heathcheck::HTTP::healthcheck.grucloud.org               │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├──────────────────────┬───────────────────────────────────────────────┤
│ Route53::HealthCheck │ heathcheck::HTTP::healthcheck.grucloud.org    │
└──────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t HealthCheck&quot; executed in 9s, 110 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────┐
│ 1 Route53::HealthCheck from aws                                       │
├───────────────────────────────────────────────────────────────────────┤
│ name: heathcheck::HTTP::healthcheck.grucloud.org                      │
│ managedByUs: Yes                                                      │
│ live:                                                                 │
│   Id: d367787b-ade5-4e32-a2d5-a689f5ddd615                            │
│   CallerReference: grucloud-d7f1133e-80d4-46a0-9dbf-a2e836f94dc2      │
│   HealthCheckConfig:                                                  │
│     Port: 80                                                          │
│     Type: HTTP                                                        │
│     FullyQualifiedDomainName: healthcheck.grucloud.org                │
│     RequestInterval: 30                                               │
│     FailureThreshold: 3                                               │
│     MeasureLatency: false                                             │
│     Inverted: false                                                   │
│     Disabled: false                                                   │
│     EnableSNI: false                                                  │
│   HealthCheckVersion: 1                                               │
│   Tags:                                                               │
│     - Key: gc-created-by-provider                                     │
│       Value: aws                                                      │
│     - Key: gc-managed-by                                              │
│       Value: grucloud                                                 │
│     - Key: gc-project-name                                            │
│       Value: health-check                                             │
│     - Key: gc-stage                                                   │
│       Value: dev                                                      │
│     - Key: Name                                                       │
│       Value: heathcheck::HTTP::healthcheck.grucloud.org               │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├──────────────────────┬───────────────────────────────────────────────┤
│ Route53::HealthCheck │ heathcheck::HTTP::healthcheck.grucloud.org    │
└──────────────────────┴───────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t HealthCheck" executed in 9s, 110 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

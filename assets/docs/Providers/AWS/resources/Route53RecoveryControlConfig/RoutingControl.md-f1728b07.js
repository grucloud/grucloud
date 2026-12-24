// docs/Providers/AWS/resources/Route53RecoveryControlConfig/RoutingControl.md
var frontmatter = {
	"id": "RoutingControl",
	"title": "Routing Control"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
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
var contentHtml = `<h1 id="routing-control">Routing Control</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/recovery-control/home">Route53 Recovery Control Config Routing Control</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RoutingControl&quot;,
    group: &quot;Route53RecoveryControlConfig&quot;,
    properties: ({}) => ({
      RoutingControlName: &quot;RoutingControlCell1&quot;,
    }),
    dependencies: ({}) => ({
      controlPanel: &quot;control-panel&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RoutingControl"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RoutingControlName</span>: <span class="hljs-string">"RoutingControlCell1"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">controlPanel</span>: <span class="hljs-string">"control-panel"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Route53RecoveryControlConfig/route53-recovery-control-config">simple example</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-control-config/interfaces/createroutingcontrolcommandinput.html">CreateRoutingControlCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./ControlPanel.md">Control Panel</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Route53/HealthCheck.md">Route53 Health Check</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryControlConfig::RoutingControl</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryControlConfig::RoutingControl
" style="position: relative;">gc list -t Route53RecoveryControlConfig::RoutingControl
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryControlConfig::RoutingControl from aws                   │
├───────────────────────────────────────────────────────────────────────────┤
│ name: RoutingControlCell1                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   RoutingControlName: RoutingControlCell1                                 │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   RoutingControlArn: arn:aws:route53-recovery-control::840541460064:cont… │
│   Status: DEPLOYED                                                        │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: RoutingControlCell2                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   RoutingControlName: RoutingControlCell2                                 │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   RoutingControlArn: arn:aws:route53-recovery-control::840541460064:cont… │
│   Status: DEPLOYED                                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────────────────────────┬───────────────────────────┤
│ Route53RecoveryControlConfig::RoutingControl │ RoutingControlCell1       │
│                                              │ RoutingControlCell2       │
└──────────────────────────────────────────────┴───────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryControlConfig::RoutingControl&quot; executed in 6s, 116 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryControlConfig::RoutingControl from aws                   │
├───────────────────────────────────────────────────────────────────────────┤
│ name: RoutingControlCell1                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   RoutingControlName: RoutingControlCell1                                 │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   RoutingControlArn: arn:aws:route53-recovery-control::840541460064:cont… │
│   Status: DEPLOYED                                                        │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: RoutingControlCell2                                                 │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   RoutingControlName: RoutingControlCell2                                 │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   RoutingControlArn: arn:aws:route53-recovery-control::840541460064:cont… │
│   Status: DEPLOYED                                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────────────────────────┬───────────────────────────┤
│ Route53RecoveryControlConfig::RoutingControl │ RoutingControlCell1       │
│                                              │ RoutingControlCell2       │
└──────────────────────────────────────────────┴───────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc list -t Route53RecoveryControlConfig::RoutingControl" executed in 6s, 116 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/Route53RecoveryControlConfig/ControlPanel.md
var frontmatter = {
	"id": "ControlPanel",
	"title": "Control Panel"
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
var contentHtml = `<h1 id="control-panel">Control Panel</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/dashboard">Route53 Recovery Control Config Control Panel</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ControlPanel&quot;,
    group: &quot;Route53RecoveryControlConfig&quot;,
    properties: ({}) => ({
      ControlPanelName: &quot;control-panel&quot;,
    }),
    dependencies: ({}) => ({
      cluster: &quot;cluster&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ControlPanel"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ControlPanelName</span>: <span class="hljs-string">"control-panel"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">cluster</span>: <span class="hljs-string">"cluster"</span>,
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-control-config/interfaces/createcontrolpanelcommandinput.html">CreateControlPanelCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Cluster.md">Cluster</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./RoutingControl.md">RoutingControl</a></li>
</ul>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryControlConfig::ControlPanel</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryControlConfig::ControlPanel
" style="position: relative;">gc list -t Route53RecoveryControlConfig::ControlPanel
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryControlConfig::ControlPanel from aws                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: control-panel                                                       │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ControlPanelName: control-panel                                         │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   DefaultControlPanel: false                                              │
│   RoutingControlCount: 2                                                  │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: control-panel                                                   │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: DefaultControlPanel                                                 │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   ControlPanelName: DefaultControlPanel                                   │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   DefaultControlPanel: true                                               │
│   RoutingControlCount: 0                                                  │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────────────────┬─────────────────────────────┤
│ Route53RecoveryControlConfig::ControlPanel │ control-panel               │
│                                            │ DefaultControlPanel         │
└────────────────────────────────────────────┴─────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryControlConfig::ControlPanel&quot; executed in 6s, 109 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 2 Route53RecoveryControlConfig::ControlPanel from aws                     │
├───────────────────────────────────────────────────────────────────────────┤
│ name: control-panel                                                       │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   ControlPanelName: control-panel                                         │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   DefaultControlPanel: false                                              │
│   RoutingControlCount: 2                                                  │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: control-panel                                                   │
│                                                                           │
├───────────────────────────────────────────────────────────────────────────┤
│ name: DefaultControlPanel                                                 │
│ managedByUs: NO                                                           │
│ live:                                                                     │
│   ControlPanelName: DefaultControlPanel                                   │
│   ClusterArn: arn:aws:route53-recovery-control::840541460064:cluster/47e… │
│   ControlPanelArn: arn:aws:route53-recovery-control::840541460064:contro… │
│   DefaultControlPanel: true                                               │
│   RoutingControlCount: 0                                                  │
│   Status: DEPLOYED                                                        │
│   Tags:                                                                   │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────────────────┬─────────────────────────────┤
│ Route53RecoveryControlConfig::ControlPanel │ control-panel               │
│                                            │ DefaultControlPanel         │
└────────────────────────────────────────────┴─────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc list -t Route53RecoveryControlConfig::ControlPanel" executed in 6s, 109 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

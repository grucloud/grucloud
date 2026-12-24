// docs/Providers/AWS/resources/Route53RecoveryControlConfig/SafetyRule.md
var frontmatter = {
	"id": "SafetyRule",
	"title": "Safety Rule"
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
var contentHtml = `<h1 id="safety-rule">Safety Rule</h1>
<p>Provides <a href="https://us-west-2.console.aws.amazon.com/route53recovery/home#/dashboard">Route53 Recovery Control Config Safety Rule</a></p>
<h2 id="examples">Examples</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SafetyRule&quot;,
    group: &quot;Route53RecoveryControlConfig&quot;,
    properties: ({ getId }) => ({
      AssertionRule: {
        AssertedControls: [
          \`\${getId({
            type: &quot;RoutingControl&quot;,
            group: &quot;Route53RecoveryControlConfig&quot;,
            name: &quot;RoutingControlCell1&quot;,
          })}\`,
          \`\${getId({
            type: &quot;RoutingControl&quot;,
            group: &quot;Route53RecoveryControlConfig&quot;,
            name: &quot;RoutingControlCell2&quot;,
          })}\`,
        ],
        ControlPanelArn: \`\${getId({
          type: &quot;ControlPanel&quot;,
          group: &quot;Route53RecoveryControlConfig&quot;,
          name: &quot;control-panel&quot;,
        })}\`,
        Name: &quot;SafetyRuleMinCellsActive&quot;,
        RuleConfig: {
          Inverted: true,
          Threshold: 1,
          Type: &quot;ATLEAST&quot;,
        },
        WaitPeriodMs: 5000,
      },
    }),
    dependencies: ({}) => ({
      controlPanel: &quot;control-panel&quot;,
      routingControls: [&quot;RoutingControlCell1&quot;, &quot;RoutingControlCell2&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SafetyRule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">AssertionRule</span>: {
        <span class="hljs-title class_">AssertedControls</span>: [
          <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"RoutingControl"</span>,
            group: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
            name: <span class="hljs-string">"RoutingControlCell1"</span>,
          })}</span>\`</span>,
          <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"RoutingControl"</span>,
            group: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
            name: <span class="hljs-string">"RoutingControlCell2"</span>,
          })}</span>\`</span>,
        ],
        <span class="hljs-title class_">ControlPanelArn</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
          type: <span class="hljs-string">"ControlPanel"</span>,
          group: <span class="hljs-string">"Route53RecoveryControlConfig"</span>,
          name: <span class="hljs-string">"control-panel"</span>,
        })}</span>\`</span>,
        <span class="hljs-title class_">Name</span>: <span class="hljs-string">"SafetyRuleMinCellsActive"</span>,
        <span class="hljs-title class_">RuleConfig</span>: {
          <span class="hljs-title class_">Inverted</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-title class_">Threshold</span>: <span class="hljs-number">1</span>,
          <span class="hljs-title class_">Type</span>: <span class="hljs-string">"ATLEAST"</span>,
        },
        <span class="hljs-title class_">WaitPeriodMs</span>: <span class="hljs-number">5000</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">controlPanel</span>: <span class="hljs-string">"control-panel"</span>,
      <span class="hljs-attr">routingControls</span>: [<span class="hljs-string">"RoutingControlCell1"</span>, <span class="hljs-string">"RoutingControlCell2"</span>],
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
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-route53-recovery-control-config/interfaces/createsafetyrulecommandinput.html">CreateSafetyRuleCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./ControlPanel.md">Control Panel</a></li>
<li><a href="./RoutingControl.md">Routing Control</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="list">List</h2>
<p>List the endpoints with the <strong>Route53RecoveryControlConfig::SafetyRule</strong> filter:</p>
<pre><code class="language-sh hljs" data-code="gc list -t Route53RecoveryControlConfig::SafetyRule
" style="position: relative;">gc list -t Route53RecoveryControlConfig::SafetyRule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryControlConfig::SafetyRule from aws                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: SafetyRuleMinCellsActive                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AssertionRule:                                                          │
│     AssertedControls:                                                     │
│       - &quot;arn:aws:route53-recovery-control::840541460064:controlpanel/0ad… │
│       - &quot;arn:aws:route53-recovery-control::840541460064:controlpanel/0ad… │
│     ControlPanelArn: arn:aws:route53-recovery-control::840541460064:cont… │
│     Name: SafetyRuleMinCellsActive                                        │
│     RuleConfig:                                                           │
│       Inverted: true                                                      │
│       Threshold: 1                                                        │
│       Type: ATLEAST                                                       │
│     SafetyRuleArn: arn:aws:route53-recovery-control::840541460064:contro… │
│     Status: DEPLOYED                                                      │
│     WaitPeriodMs: 5000                                                    │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: SafetyRuleMinCellsActive                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────────────────────┬───────────────────────────────┤
│ Route53RecoveryControlConfig::SafetyRule │ SafetyRuleMinCellsActive      │
└──────────────────────────────────────────┴───────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc list -t Route53RecoveryControlConfig::SafetyRule&quot; executed in 6s, 117 MB

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 Route53RecoveryControlConfig::SafetyRule from aws                       │
├───────────────────────────────────────────────────────────────────────────┤
│ name: SafetyRuleMinCellsActive                                            │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   AssertionRule:                                                          │
│     AssertedControls:                                                     │
│       - "arn:aws:route53-recovery-control::840541460064:controlpanel/0ad… │
│       - "arn:aws:route53-recovery-control::840541460064:controlpanel/0ad… │
│     ControlPanelArn: arn:aws:route53-recovery-control::840541460064:cont… │
│     Name: SafetyRuleMinCellsActive                                        │
│     RuleConfig:                                                           │
│       Inverted: true                                                      │
│       Threshold: 1                                                        │
│       Type: ATLEAST                                                       │
│     SafetyRuleArn: arn:aws:route53-recovery-control::840541460064:contro… │
│     Status: DEPLOYED                                                      │
│     WaitPeriodMs: 5000                                                    │
│   Tags:                                                                   │
│     gc-managed-by: grucloud                                               │
│     gc-project-name: route53-recovery-control-config                      │
│     gc-stage: dev                                                         │
│     gc-created-by-provider: aws                                           │
│     Name: SafetyRuleMinCellsActive                                        │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├──────────────────────────────────────────┬───────────────────────────────┤
│ Route53RecoveryControlConfig::SafetyRule │ SafetyRuleMinCellsActive      │
└──────────────────────────────────────────┴───────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc list -t Route53RecoveryControlConfig::SafetyRule" executed in 6s, 117 MB

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

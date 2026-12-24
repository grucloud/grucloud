// docs/Providers/AWS/resources/CloudWatchEvents/Rule.md
var frontmatter = {
	"id": "Rule",
	"title": "Rule"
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
var contentHtml = `<h1 id="rule">Rule</h1>
<p>Manages an Event Bridge <a href="https://console.aws.amazon.com/events/home?#/rules">Rule</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  { type: &quot;EventBus&quot;, group: &quot;CloudWatchEvents&quot;, name: &quot;bus-test&quot; },
  {
    type: &quot;Rule&quot;,
    group: &quot;CloudWatchEvents&quot;,
    name: &quot;rule-test&quot;,
    properties: ({}) => ({
      EventPattern:
        '{&quot;source&quot;:[&quot;aws.ec2&quot;],&quot;detail-type&quot;:[&quot;EC2 Instance State-change Notification&quot;]}',
      State: &quot;ENABLED&quot;,
      Description: &quot;testing rule&quot;,
    }),
  },
  {
    type: &quot;Rule&quot;,
    group: &quot;CloudWatchEvents&quot;,
    name: &quot;rule-test-ec2&quot;,
    properties: ({}) => ({
      EventPattern:
        '{&quot;source&quot;:[&quot;aws.acm&quot;],&quot;detail-type&quot;:[&quot;ACM Certificate Approaching Expiration&quot;]}',
      State: &quot;ENABLED&quot;,
    }),
    dependencies: () => ({
      eventBus: &quot;bus-test&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  { <span class="hljs-attr">type</span>: <span class="hljs-string">"EventBus"</span>, <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"bus-test"</span> },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Rule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"rule-test"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">EventPattern</span>:
        <span class="hljs-string">'{"source":["aws.ec2"],"detail-type":["EC2 Instance State-change Notification"]}'</span>,
      <span class="hljs-title class_">State</span>: <span class="hljs-string">"ENABLED"</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"testing rule"</span>,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Rule"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"rule-test-ec2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">EventPattern</span>:
        <span class="hljs-string">'{"source":["aws.acm"],"detail-type":["ACM Certificate Approaching Expiration"]}'</span>,
      <span class="hljs-title class_">State</span>: <span class="hljs-string">"ENABLED"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">eventBus</span>: <span class="hljs-string">"bus-test"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-events/interfaces/putrulecommandinput.html">PutRuleCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./EventBus.md">Event Bus</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/event">simple example</a></li>
</ul>
<h2 id="list">List</h2>
<p>The rules can be filtered with the <em>CloudWatchEvents::Rule</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchEvents::Rule
" style="position: relative;">gc l -t CloudWatchEvents::Rule
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 15/15
┌─────────────────────────────────────────────────────────────────────────────┐
│ 3 CloudWatchEvents::Rule from aws                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: AutoScalingManagedRule                                                │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   Name: AutoScalingManagedRule                                              │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/AutoScalingManagedRule    │
│   EventPattern: {&quot;source&quot;:[&quot;aws.ec2&quot;],&quot;detail-type&quot;:[&quot;EC2 Instance Rebalan… │
│   State: ENABLED                                                            │
│   Description: This rule is used to route Instance notifications to EC2 Au… │
│   ManagedBy: autoscaling.amazonaws.com                                      │
│   EventBusName: default                                                     │
│   Tags: []                                                                  │
│   Targets:                                                                  │
│     - Id: autoscaling                                                       │
│       Arn: arn:aws:autoscaling:eu-west-2:::                                 │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-test                                                             │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: rule-test                                                           │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/rule-test                 │
│   EventPattern: {&quot;source&quot;:[&quot;aws.ec2&quot;],&quot;detail-type&quot;:[&quot;EC2 Instance State-c… │
│   State: ENABLED                                                            │
│   Description: testing rule updated                                         │
│   EventBusName: default                                                     │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: aws-example-cloudwatchevent                                    │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule-test                                                      │
│   Targets: []                                                               │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-test-ec2                                                         │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: rule-test-ec2                                                       │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/bus-test/rule-test-ec2    │
│   EventPattern: {&quot;source&quot;:[&quot;aws.acm&quot;],&quot;detail-type&quot;:[&quot;ACM Certificate Appr… │
│   State: ENABLED                                                            │
│   EventBusName: bus-test                                                    │
│   Targets: []                                                               │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: aws-example-cloudwatchevent                                    │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule-test-ec2                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────┬───────────────────────────────────────┤
│ CloudWatchEvents::Rule         │ AutoScalingManagedRule                │
│                                │ rule-test                             │
│                                │ rule-test-ec2                         │
└────────────────────────────────┴───────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command &quot;gc l -t Rule&quot; executed in 12s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 15/15
┌─────────────────────────────────────────────────────────────────────────────┐
│ 3 CloudWatchEvents::Rule from aws                                           │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: AutoScalingManagedRule                                                │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   Name: AutoScalingManagedRule                                              │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/AutoScalingManagedRule    │
│   EventPattern: {"source":["aws.ec2"],"detail-type":["EC2 Instance Rebalan… │
│   State: ENABLED                                                            │
│   Description: This rule is used to route Instance notifications to EC2 Au… │
│   ManagedBy: autoscaling.amazonaws.com                                      │
│   EventBusName: default                                                     │
│   Tags: []                                                                  │
│   Targets:                                                                  │
│     - Id: autoscaling                                                       │
│       Arn: arn:aws:autoscaling:eu-west-2:::                                 │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-test                                                             │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: rule-test                                                           │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/rule-test                 │
│   EventPattern: {"source":["aws.ec2"],"detail-type":["EC2 Instance State-c… │
│   State: ENABLED                                                            │
│   Description: testing rule updated                                         │
│   EventBusName: default                                                     │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: aws-example-cloudwatchevent                                    │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule-test                                                      │
│   Targets: []                                                               │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: rule-test-ec2                                                         │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: rule-test-ec2                                                       │
│   Arn: arn:aws:events:eu-west-2:840541460064:rule/bus-test/rule-test-ec2    │
│   EventPattern: {"source":["aws.acm"],"detail-type":["ACM Certificate Appr… │
│   State: ENABLED                                                            │
│   EventBusName: bus-test                                                    │
│   Targets: []                                                               │
│   Tags:                                                                     │
│     - Key: gc-created-by-provider                                           │
│       Value: aws                                                            │
│     - Key: gc-managed-by                                                    │
│       Value: grucloud                                                       │
│     - Key: gc-project-name                                                  │
│       Value: aws-example-cloudwatchevent                                    │
│     - Key: gc-stage                                                         │
│       Value: dev                                                            │
│     - Key: Name                                                             │
│       Value: rule-test-ec2                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────┬───────────────────────────────────────┤
│ CloudWatchEvents::Rule         │ AutoScalingManagedRule                │
│                                │ rule-test                             │
│                                │ rule-test-ec2                         │
└────────────────────────────────┴───────────────────────────────────────┘
3 resources, 1 type, 1 provider
Command "gc l -t Rule" executed in 12s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

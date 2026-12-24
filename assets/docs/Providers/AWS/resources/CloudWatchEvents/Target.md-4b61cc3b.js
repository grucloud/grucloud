// docs/Providers/AWS/resources/CloudWatchEvents/Target.md
var frontmatter = {
	"id": "Target",
	"title": "Target"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
		"level": 2,
		"children": [
			{
				"value": "Target to an SQS Queue",
				"id": "target-to-an-sqs-queue",
				"level": 3,
				"children": []
			},
			{
				"value": "Target to a StepFunction State Machine",
				"id": "target-to-a-step-function-state-machine",
				"level": 3,
				"children": []
			},
			{
				"value": "Target to a Log Group",
				"id": "target-to-a-log-group",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="target">Target</h1>
<p>Manages a <a href="https://console.aws.amazon.com/events/home?#/rules">CloudWatch Event Target</a>.</p>
<h2 id="sample-code">Sample code</h2>
<h3 id="target-to-an-sqs-queue">Target to an SQS Queue</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Target&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      Id: &quot;S3NewImageEvent&quot;,
    }),
    dependencies: () => ({
      rule: &quot;sam-app-S3NewImageEvent&quot;,
      sqsQueue: &quot;sam-app-NewImageEventQueue&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Target"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Id</span>: <span class="hljs-string">"S3NewImageEvent"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">rule</span>: <span class="hljs-string">"sam-app-S3NewImageEvent"</span>,
      <span class="hljs-attr">sqsQueue</span>: <span class="hljs-string">"sam-app-NewImageEventQueue"</span>,
    }),
  },
];
</code></pre>
<h3 id="target-to-a-step-function-state-machine">Target to a StepFunction State Machine</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Target&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      Id: &quot;terraform-20220331194525125100000008&quot;,
    }),
    dependencies: () => ({
      rule: &quot;terraform-20220331194511828000000002&quot;,
      role: &quot;terraform-20220331194511828200000005&quot;,
      sfnStateMachine: &quot;eventbridge-state-machine-demo&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Target"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Id</span>: <span class="hljs-string">"terraform-20220331194525125100000008"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">rule</span>: <span class="hljs-string">"terraform-20220331194511828000000002"</span>,
      <span class="hljs-attr">role</span>: <span class="hljs-string">"terraform-20220331194511828200000005"</span>,
      <span class="hljs-attr">sfnStateMachine</span>: <span class="hljs-string">"eventbridge-state-machine-demo"</span>,
    }),
  },
];
</code></pre>
<h3 id="target-to-a-log-group">Target to a Log Group</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Target&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      Id: &quot;CloudWatchLogTarget&quot;,
    }),
    dependencies: () => ({
      rule: &quot;sam-app-EventBusLogRule&quot;,
      logGroup: &quot;/aws/events/sam-app&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Target"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Id</span>: <span class="hljs-string">"CloudWatchLogTarget"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">rule</span>: <span class="hljs-string">"sam-app-EventBusLogRule"</span>,
      <span class="hljs-attr">logGroup</span>: <span class="hljs-string">"/aws/events/sam-app"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-events/modules/puttargetsrequest.html">PutTargetsRequest</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../APIGateway/RestApi.md">APIGateway RestApi</a></li>
<li><a href="../CloudWatchEvents/EventBus.md">CloudWatchEvents EventBus</a></li>
<li><a href="../CloudWatchEvents/Rule.md">CloudWatchEvents Rule</a></li>
<li><a href="../CloudWatchEvents/ApiDestination.md">CloudWatchEvent Api Destination</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs Log Group</a></li>
<li><a href="../CodeBuild/Project.md">CodeBuild Project</a></li>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
<li><a href="../ECS/Task.md">ECS Task</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/event">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/S3/s3-eventbridge">s3-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-sfn-terraform">eventbridge-sfn-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-eventbridge">sfn-eventbridge</a></li>
</ul>
<h2 id="list">List</h2>
<p>The rules can be filtered with the <em>CloudWatchEvents::Target</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchEvents::Target
" style="position: relative;">gc l -t CloudWatchEvents::Target
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::Target from aws                                   │
├───────────────────────────────────────────────────────────────────────┤
│ name: target::AutoScalingManagedRule::autoscaling                     │
│ managedByUs: NO                                                       │
│ live:                                                                 │
│   Arn: arn:aws:autoscaling:us-east-1:::                               │
│   Id: autoscaling                                                     │
│   Rule: AutoScalingManagedRule                                        │
│   EventBusName: default                                               │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├──────────────────────────┬───────────────────────────────────────────┤
│ CloudWatchEvents::Target │ target::AutoScalingManagedRule::autoscal… │
└──────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatchEvents::Target&quot; executed in 5s, 170 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchEvents::Target from aws                                   │
├───────────────────────────────────────────────────────────────────────┤
│ name: target::AutoScalingManagedRule::autoscaling                     │
│ managedByUs: NO                                                       │
│ live:                                                                 │
│   Arn: arn:aws:autoscaling:us-east-1:::                               │
│   Id: autoscaling                                                     │
│   Rule: AutoScalingManagedRule                                        │
│   EventBusName: default                                               │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────┐
│ aws                                                                  │
├──────────────────────────┬───────────────────────────────────────────┤
│ CloudWatchEvents::Target │ target::AutoScalingManagedRule::autoscal… │
└──────────────────────────┴───────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatchEvents::Target" executed in 5s, 170 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

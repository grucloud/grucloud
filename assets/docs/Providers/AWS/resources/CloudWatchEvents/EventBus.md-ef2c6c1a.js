// docs/Providers/AWS/resources/CloudWatchEvents/EventBus.md
var frontmatter = {
	"id": "EventBus",
	"title": "EventBus"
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
var contentHtml = `<h1 id="event-bus">EventBus</h1>
<p>Manages an Event Bridge <a href="https://console.aws.amazon.com/events/home?#/eventbuses">Event Bus</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EventBus&quot;,
    group: &quot;CloudWatchEvents&quot;,
    properties: ({}) => ({
      Name: &quot;OrdersEventBus&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EventBus"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchEvents"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"OrdersEventBus"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-events/interfaces/createeventbuscommandinput.html">CreateEventBusCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Rule.md">Rule</a></li>
<li><a href="../ApiGatewayV2/Integration.md">ApiGatewayV2 Integration</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/event">simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-http-api-eventbridge">serverless-patterns apigw-http-api-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/APIGateway/apigw-rest-api-eventbridge-terraform">serverless-patterns apigw-rest-api-eventbridge-terraform</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/appsync-eventbridge">serverless-patterns appsync-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-api-destinations/1-webhook-site">serverless-patterns webhook-site</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchEvent/eventbridge-api-destinations/5-zendesk">serverless-patterns zendesk</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge">serverless-patterns fargate-eventbridge</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-eventbridge">serverless-patterns sfn-eventbridge</a></li>
</ul>
<h2 id="list">List</h2>
<p>The event buses can be filtered with the <em>EventBus</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t EventBus
" style="position: relative;">gc l -t EventBus
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 CloudWatchEvents::EventBus from aws                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: bus-test                                                              │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: bus-test                                                            │
│   Arn: arn:aws:events:eu-west-2:840541460064:event-bus/bus-test             │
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
│       Value: bus-test                                                       │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                               │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   Name: default                                                             │
│   Arn: arn:aws:events:eu-west-2:840541460064:event-bus/default              │
│   Tags: []                                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────┬───────────────────────────────────────┤
│ CloudWatchEvents::EventBus     │ bus-test                              │
│                                │ default                               │
└────────────────────────────────┴───────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t EventBus&quot; executed in 5s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────┐
│ 2 CloudWatchEvents::EventBus from aws                                       │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: bus-test                                                              │
│ managedByUs: Yes                                                            │
│ live:                                                                       │
│   Name: bus-test                                                            │
│   Arn: arn:aws:events:eu-west-2:840541460064:event-bus/bus-test             │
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
│       Value: bus-test                                                       │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ name: default                                                               │
│ managedByUs: NO                                                             │
│ live:                                                                       │
│   Name: default                                                             │
│   Arn: arn:aws:events:eu-west-2:840541460064:event-bus/default              │
│   Tags: []                                                                  │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────┐
│ aws                                                                    │
├────────────────────────────────┬───────────────────────────────────────┤
│ CloudWatchEvents::EventBus     │ bus-test                              │
│                                │ default                               │
└────────────────────────────────┴───────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t EventBus" executed in 5s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

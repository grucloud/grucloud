// docs/Providers/AWS/resources/SQS/Queue.md
var frontmatter = {
	"id": "Queue",
	"title": "Queue"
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
		"value": "Dependecies",
		"id": "dependecies",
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
var contentHtml = `<h1 id="queue">Queue</h1>
<p>Manages an <a href="https://console.aws.amazon.com/sqs/v2/home?#/">SQS Queue</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Queue&quot;,
    group: &quot;SQS&quot;,
    properties: ({}) => ({
      Name: &quot;my-queue&quot;,
      tags: {
        &quot;my-tag&quot;: &quot;my-value&quot;,
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Queue"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SQS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-queue"</span>,
      <span class="hljs-attr">tags</span>: {
        <span class="hljs-string">"my-tag"</span>: <span class="hljs-string">"my-value"</span>,
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-sqs/interfaces/createqueuecommandinput.html">CreateQueueCommandInput</a></li>
</ul>
<h2 id="dependecies">Dependecies</h2>
<ul>
<li><a href="../SNS/Topic.md">SNS Topic</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../StepFunctions/StateMachine.md">StepFunctions StateMachine</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SQS/sqs-simple">Simple example</a></li>
</ul>
<h2 id="list">List</h2>
<p>The queues can be filtered with the <em>Queue</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Queue
" style="position: relative;">gc l -t Queue
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 SQS::Queue from aws                                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-queue                                                               │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   QueueUrl: https://sqs.eu-west-2.amazonaws.com/840541460064/my-queue        │
│   Attributes:                                                                │
│     QueueArn: arn:aws:sqs:eu-west-2:840541460064:my-queue                    │
│     ApproximateNumberOfMessages: 0                                           │
│     ApproximateNumberOfMessagesNotVisible: 0                                 │
│     ApproximateNumberOfMessagesDelayed: 0                                    │
│     CreatedTimestamp: 1632404531                                             │
│     LastModifiedTimestamp: 1632404531                                        │
│     VisibilityTimeout: 30                                                    │
│     MaximumMessageSize: 262144                                               │
│     MessageRetentionPeriod: 345600                                           │
│     DelaySeconds: 0                                                          │
│     ReceiveMessageWaitTimeSeconds: 0                                         │
│   tags:                                                                      │
│     gc-managed-by: grucloud                                                  │
│     gc-project-name: lambda-sqs-nodejs                                       │
│     gc-stage: dev                                                            │
│     my-tag: my-value                                                         │
│     gc-created-by-provider: aws                                              │
│     Name: my-queue                                                           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────┬────────────────────────────────────────────────────────────────┤
│ SQS::Queue │ my-queue                                                       │
└────────────┴────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Queue&quot; executed in 4s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 SQS::Queue from aws                                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: my-queue                                                               │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   QueueUrl: https://sqs.eu-west-2.amazonaws.com/840541460064/my-queue        │
│   Attributes:                                                                │
│     QueueArn: arn:aws:sqs:eu-west-2:840541460064:my-queue                    │
│     ApproximateNumberOfMessages: 0                                           │
│     ApproximateNumberOfMessagesNotVisible: 0                                 │
│     ApproximateNumberOfMessagesDelayed: 0                                    │
│     CreatedTimestamp: 1632404531                                             │
│     LastModifiedTimestamp: 1632404531                                        │
│     VisibilityTimeout: 30                                                    │
│     MaximumMessageSize: 262144                                               │
│     MessageRetentionPeriod: 345600                                           │
│     DelaySeconds: 0                                                          │
│     ReceiveMessageWaitTimeSeconds: 0                                         │
│   tags:                                                                      │
│     gc-managed-by: grucloud                                                  │
│     gc-project-name: lambda-sqs-nodejs                                       │
│     gc-stage: dev                                                            │
│     my-tag: my-value                                                         │
│     gc-created-by-provider: aws                                              │
│     Name: my-queue                                                           │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────┬────────────────────────────────────────────────────────────────┤
│ SQS::Queue │ my-queue                                                       │
└────────────┴────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Queue" executed in 4s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

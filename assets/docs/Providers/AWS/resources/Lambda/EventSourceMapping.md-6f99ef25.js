// docs/Providers/AWS/resources/Lambda/EventSourceMapping.md
var frontmatter = {
	"id": "EventSourceMapping",
	"title": "Event Source Mapping"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "SQS Queue Source Mapping",
			"id": "sqs-queue-source-mapping",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="event-source-mapping">Event Source Mapping</h1>
<p>Provides an <a href="https://console.aws.amazon.com/lambda/home">Event Source Mapping</a></p>
<h2 id="examples">Examples</h2>
<h3 id="sqs-queue-source-mapping">SQS Queue Source Mapping</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;EventSourceMapping&quot;,
    group: &quot;Lambda&quot;,
    properties: ({}) => ({
      BatchSize: 10,
      MaximumBatchingWindowInSeconds: 0,
    }),
    dependencies: () => ({
      lambdaFunction: &quot;lambda-hello-world&quot;,
      sqsQueue: &quot;my-queue-lambda&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"EventSourceMapping"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Lambda"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">BatchSize</span>: <span class="hljs-number">10</span>,
      <span class="hljs-title class_">MaximumBatchingWindowInSeconds</span>: <span class="hljs-number">0</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"lambda-hello-world"</span>,
      <span class="hljs-attr">sqsQueue</span>: <span class="hljs-string">"my-queue-lambda"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Lambda/nodejs/sqs-lambda/">sqs feeding lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/Kinesis/kinesis-stream">kinesis stream feeding lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SQS/sqs-lambda-terraform-python">serverless-patterns sqs-lambda-terraform-python</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-lambda/interfaces/createeventsourcemappingcommandinput.html">CreateEventSourceMappingCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Function.md">Lambda Function</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../Kinesis/Stream.md">Kinesis Stream</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of event source mappings can be displayed and filtered with the type <strong>EventSourceMapping</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t EventSourceMapping
" style="position: relative;">gc list -t EventSourceMapping
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Lambda::EventSourceMapping from aws                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: mapping-lambda-hello-world-my-queue                                    │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   UUID: 369cfa51-9364-4cba-88d4-7311317adc37                                 │
│   StartingPosition: null                                                     │
│   StartingPositionTimestamp: null                                            │
│   BatchSize: 10                                                              │
│   MaximumBatchingWindowInSeconds: 0                                          │
│   ParallelizationFactor: null                                                │
│   EventSourceArn: arn:aws:sqs:eu-west-2:840541460064:my-queue                │
│   FunctionArn: arn:aws:lambda:eu-west-2:840541460064:function:lambda-hello-… │
│   LastModified: 2021-09-23T13:46:06.664Z                                     │
│   LastProcessingResult: null                                                 │
│   State: Enabled                                                             │
│   StateTransitionReason: USER_INITIATED                                      │
│   MaximumRecordAgeInSeconds: null                                            │
│   BisectBatchOnFunctionError: null                                           │
│   MaximumRetryAttempts: null                                                 │
│   TumblingWindowInSeconds: null                                              │
│   Tags:                                                                      │
│     gc-project-name: lambda-sqs-nodejs                                       │
│     gc-managed-by: grucloud                                                  │
│     gc-stage: dev                                                            │
│     gc-created-by-provider: aws                                              │
│     Name: lambda-hello-world                                                 │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────────────────────┬────────────────────────────────────────────────┤
│ Lambda::EventSourceMapping │ mapping-lambda-hello-world-my-queue            │
└────────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EventSourceMapping&quot; executed in 13s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 6/6
┌──────────────────────────────────────────────────────────────────────────────┐
│ 1 Lambda::EventSourceMapping from aws                                        │
├──────────────────────────────────────────────────────────────────────────────┤
│ name: mapping-lambda-hello-world-my-queue                                    │
│ managedByUs: Yes                                                             │
│ live:                                                                        │
│   UUID: 369cfa51-9364-4cba-88d4-7311317adc37                                 │
│   StartingPosition: null                                                     │
│   StartingPositionTimestamp: null                                            │
│   BatchSize: 10                                                              │
│   MaximumBatchingWindowInSeconds: 0                                          │
│   ParallelizationFactor: null                                                │
│   EventSourceArn: arn:aws:sqs:eu-west-2:840541460064:my-queue                │
│   FunctionArn: arn:aws:lambda:eu-west-2:840541460064:function:lambda-hello-… │
│   LastModified: 2021-09-23T13:46:06.664Z                                     │
│   LastProcessingResult: null                                                 │
│   State: Enabled                                                             │
│   StateTransitionReason: USER_INITIATED                                      │
│   MaximumRecordAgeInSeconds: null                                            │
│   BisectBatchOnFunctionError: null                                           │
│   MaximumRetryAttempts: null                                                 │
│   TumblingWindowInSeconds: null                                              │
│   Tags:                                                                      │
│     gc-project-name: lambda-sqs-nodejs                                       │
│     gc-managed-by: grucloud                                                  │
│     gc-stage: dev                                                            │
│     gc-created-by-provider: aws                                              │
│     Name: lambda-hello-world                                                 │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                         │
├────────────────────────────┬────────────────────────────────────────────────┤
│ Lambda::EventSourceMapping │ mapping-lambda-hello-world-my-queue            │
└────────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EventSourceMapping" executed in 13s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

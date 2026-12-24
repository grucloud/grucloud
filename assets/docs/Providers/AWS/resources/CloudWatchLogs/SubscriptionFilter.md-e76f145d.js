// docs/Providers/AWS/resources/CloudWatchLogs/SubscriptionFilter.md
var frontmatter = {
	"id": "SubscriptionFilter",
	"title": "Subscription Filter"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
		"level": 2,
		"children": [{
			"value": "Lambda function as a destination",
			"id": "lambda-function-as-a-destination",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Properties",
		"id": "properties",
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
var contentHtml = `<h1 id="subscription-filter">Subscription Filter</h1>
<p>Manages a <a href="https://console.aws.amazon.com/cloudwatch/home?#logsV2:log-groups">Cloud Watch Subscription Filter</a>.</p>
<h2 id="sample-code">Sample code</h2>
<h3 id="lambda-function-as-a-destination">Lambda function as a destination</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SubscriptionFilter&quot;,
    group: &quot;CloudWatchLogs&quot;,
    properties: ({}) => ({
      distribution: &quot;ByLogStream&quot;,
      filterName: &quot;my-filter&quot;,
      filterPattern: '[timestamp=*Z, request_id=&quot;*-*&quot;, event]',
    }),
    dependencies: ({}) => ({
      cloudWatchLogGroup: &quot;my-log-group&quot;,
      lambdaFunction: &quot;receive-cloudwatch-log-group&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SubscriptionFilter"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CloudWatchLogs"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">distribution</span>: <span class="hljs-string">"ByLogStream"</span>,
      <span class="hljs-attr">filterName</span>: <span class="hljs-string">"my-filter"</span>,
      <span class="hljs-attr">filterPattern</span>: <span class="hljs-string">'[timestamp=*Z, request_id="*-*", event]'</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">cloudWatchLogGroup</span>: <span class="hljs-string">"my-log-group"</span>,
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"receive-cloudwatch-log-group"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-cloudwatch-logs/modules/putsubscriptionfilterrequest.html">PutSubscriptionFilterRequest</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatchLogs/subscription-filter">subscription filter</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../Kinesis/Stream.md">Kinesis Stream</a></li>
<li><a href="../Firehose/DeliveryStream.md">Firehose DeliveryStream</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="list">List</h2>
<p>The subscription filters can be filtered with the <em>SubscriptionFilter</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CloudWatchLogs::SubscriptionFilter
" style="position: relative;">gc l -t CloudWatchLogs::SubscriptionFilter
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchLogs::SubscriptionFilter from aws                                             │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-log-group::my-filter                                                             │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   creationTime: 1658497631294                                                             │
│   destinationArn: arn:aws:lambda:us-east-1:840541460064:function:receive-cloudwatch-log-… │
│   distribution: ByLogStream                                                               │
│   filterName: my-filter                                                                   │
│   filterPattern: [timestamp=*Z, request_id=&quot;*-*&quot;, event]                                  │
│   logGroupName: my-log-group                                                              │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├────────────────────────────────────┬─────────────────────────────────────────────────────┤
│ CloudWatchLogs::SubscriptionFilter │ my-log-group::my-filter                             │
└────────────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CloudWatchLogs::SubscriptionFilter&quot; executed in 5s, 109 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CloudWatchLogs::SubscriptionFilter from aws                                             │
├───────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-log-group::my-filter                                                             │
│ managedByUs: Yes                                                                          │
│ live:                                                                                     │
│   creationTime: 1658497631294                                                             │
│   destinationArn: arn:aws:lambda:us-east-1:840541460064:function:receive-cloudwatch-log-… │
│   distribution: ByLogStream                                                               │
│   filterName: my-filter                                                                   │
│   filterPattern: [timestamp=*Z, request_id="*-*", event]                                  │
│   logGroupName: my-log-group                                                              │
│                                                                                           │
└───────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                      │
├────────────────────────────────────┬─────────────────────────────────────────────────────┤
│ CloudWatchLogs::SubscriptionFilter │ my-log-group::my-filter                             │
└────────────────────────────────────┴─────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CloudWatchLogs::SubscriptionFilter" executed in 5s, 109 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

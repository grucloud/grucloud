// docs/Providers/AWS/resources/SNS/Subscription.md
var frontmatter = {
	"id": "SNSSubscription",
	"title": "Subscription"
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
var contentHtml = `<h1 id="subscription">Subscription</h1>
<p>Manages an <a href="https://console.aws.amazon.com/sns/v3/home?#/">SNS Subscription</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Subscription&quot;,
    group: &quot;SNS&quot;,
    properties: ({}) => ({
      RawMessageDelivery: &quot;false&quot;,
      PendingConfirmation: &quot;false&quot;,
      ConfirmationWasAuthenticated: &quot;true&quot;,
    }),
    dependencies: () => ({
      snsTopic: &quot;app-MySnsTopic&quot;,
      lambdaFunction: &quot;app-TopicConsumerFunction1&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Subscription"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SNS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">RawMessageDelivery</span>: <span class="hljs-string">"false"</span>,
      <span class="hljs-title class_">PendingConfirmation</span>: <span class="hljs-string">"false"</span>,
      <span class="hljs-title class_">ConfirmationWasAuthenticated</span>: <span class="hljs-string">"true"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">snsTopic</span>: <span class="hljs-string">"app-MySnsTopic"</span>,
      <span class="hljs-attr">lambdaFunction</span>: <span class="hljs-string">"app-TopicConsumerFunction1"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-sns/modules/subscribeinput.html">SubscribeInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Topic.md">SNS Topic</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sns-lambda">SNS with Lambda</a></li>
</ul>
<h2 id="list">List</h2>
<p>The subscription can be filtered with the <em>Subscription</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Subscription
" style="position: relative;">gc l -t Subscription
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 SNS::Subscription from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: subscription::sam-app-MySnsTopic-1Q2VS8SMOPR20::lambda::sam-app-To… │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Owner: 840541460064                                                     │
│   RawMessageDelivery: false                                               │
│   TopicArn: arn:aws:sns:us-east-1:840541460064:sam-app-MySnsTopic-1Q2VS8… │
│   Endpoint: arn:aws:lambda:us-east-1:840541460064:function:sam-app-Topic… │
│   Protocol: lambda                                                        │
│   PendingConfirmation: false                                              │
│   ConfirmationWasAuthenticated: true                                      │
│   SubscriptionArn: arn:aws:sns:us-east-1:840541460064:sam-app-MySnsTopic… │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ SNS::Subscription │ subscription::sam-app-MySnsTopic-1Q2VS8SMOPR20::lam… │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Subscription&quot; executed in 4s, 105 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌───────────────────────────────────────────────────────────────────────────┐
│ 1 SNS::Subscription from aws                                              │
├───────────────────────────────────────────────────────────────────────────┤
│ name: subscription::sam-app-MySnsTopic-1Q2VS8SMOPR20::lambda::sam-app-To… │
│ managedByUs: Yes                                                          │
│ live:                                                                     │
│   Owner: 840541460064                                                     │
│   RawMessageDelivery: false                                               │
│   TopicArn: arn:aws:sns:us-east-1:840541460064:sam-app-MySnsTopic-1Q2VS8… │
│   Endpoint: arn:aws:lambda:us-east-1:840541460064:function:sam-app-Topic… │
│   Protocol: lambda                                                        │
│   PendingConfirmation: false                                              │
│   ConfirmationWasAuthenticated: true                                      │
│   SubscriptionArn: arn:aws:sns:us-east-1:840541460064:sam-app-MySnsTopic… │
│                                                                           │
└───────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├───────────────────┬──────────────────────────────────────────────────────┤
│ SNS::Subscription │ subscription::sam-app-MySnsTopic-1Q2VS8SMOPR20::lam… │
└───────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Subscription" executed in 4s, 105 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

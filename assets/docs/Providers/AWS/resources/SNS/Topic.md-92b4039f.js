// docs/Providers/AWS/resources/SNS/Topic.md
var frontmatter = {
	"id": "SNSTopic",
	"title": "Topic"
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
var contentHtml = `<h1 id="topic">Topic</h1>
<p>Manages an <a href="https://console.aws.amazon.com/sns/v3/home?#/">SNS Topic</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Topic&quot;,
    group: &quot;SNS&quot;,
    name: &quot;MySnsTopic&quot;,
    properties: ({ config }) => ({
      Attributes: {
        Policy: {
          Version: &quot;2008-10-17&quot;,
          Id: &quot;__default_policy_ID&quot;,
          Statement: [
            {
              Sid: &quot;__default_statement_ID&quot;,
              Effect: &quot;Allow&quot;,
              Principal: {
                AWS: &quot;*&quot;,
              },
              Action: [
                &quot;SNS:GetTopicAttributes&quot;,
                &quot;SNS:SetTopicAttributes&quot;,
                &quot;SNS:AddPermission&quot;,
                &quot;SNS:RemovePermission&quot;,
                &quot;SNS:DeleteTopic&quot;,
                &quot;SNS:Subscribe&quot;,
                &quot;SNS:ListSubscriptionsByTopic&quot;,
                &quot;SNS:Publish&quot;,
              ],
              Resource: \`arn:aws:sns:\${
                config.region
              }:\${config.accountId()}:MySnsTopic\`,
              Condition: {
                StringEquals: {
                  &quot;AWS:SourceOwner&quot;: \`\${config.accountId()}\`,
                },
              },
            },
          ],
        },
        DisplayName: &quot;&quot;,
        DeliveryPolicy: {
          http: {
            defaultHealthyRetryPolicy: {
              minDelayTarget: 20,
              maxDelayTarget: 20,
              numRetries: 3,
              numMaxDelayRetries: 0,
              numNoDelayRetries: 0,
              numMinDelayRetries: 0,
              backoffFunction: &quot;linear&quot;,
            },
            disableSubscriptionOverrides: false,
          },
        },
      },
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Topic"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"SNS"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"MySnsTopic"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-title class_">Attributes</span>: {
        <span class="hljs-title class_">Policy</span>: {
          <span class="hljs-title class_">Version</span>: <span class="hljs-string">"2008-10-17"</span>,
          <span class="hljs-title class_">Id</span>: <span class="hljs-string">"__default_policy_ID"</span>,
          <span class="hljs-title class_">Statement</span>: [
            {
              <span class="hljs-title class_">Sid</span>: <span class="hljs-string">"__default_statement_ID"</span>,
              <span class="hljs-title class_">Effect</span>: <span class="hljs-string">"Allow"</span>,
              <span class="hljs-title class_">Principal</span>: {
                <span class="hljs-attr">AWS</span>: <span class="hljs-string">"*"</span>,
              },
              <span class="hljs-title class_">Action</span>: [
                <span class="hljs-string">"SNS:GetTopicAttributes"</span>,
                <span class="hljs-string">"SNS:SetTopicAttributes"</span>,
                <span class="hljs-string">"SNS:AddPermission"</span>,
                <span class="hljs-string">"SNS:RemovePermission"</span>,
                <span class="hljs-string">"SNS:DeleteTopic"</span>,
                <span class="hljs-string">"SNS:Subscribe"</span>,
                <span class="hljs-string">"SNS:ListSubscriptionsByTopic"</span>,
                <span class="hljs-string">"SNS:Publish"</span>,
              ],
              <span class="hljs-title class_">Resource</span>: <span class="hljs-string">\`arn:aws:sns:<span class="hljs-subst">\${
                config.region
              }</span>:<span class="hljs-subst">\${config.accountId()}</span>:MySnsTopic\`</span>,
              <span class="hljs-title class_">Condition</span>: {
                <span class="hljs-title class_">StringEquals</span>: {
                  <span class="hljs-string">"AWS:SourceOwner"</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.accountId()}</span>\`</span>,
                },
              },
            },
          ],
        },
        <span class="hljs-title class_">DisplayName</span>: <span class="hljs-string">""</span>,
        <span class="hljs-title class_">DeliveryPolicy</span>: {
          <span class="hljs-attr">http</span>: {
            <span class="hljs-attr">defaultHealthyRetryPolicy</span>: {
              <span class="hljs-attr">minDelayTarget</span>: <span class="hljs-number">20</span>,
              <span class="hljs-attr">maxDelayTarget</span>: <span class="hljs-number">20</span>,
              <span class="hljs-attr">numRetries</span>: <span class="hljs-number">3</span>,
              <span class="hljs-attr">numMaxDelayRetries</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">numNoDelayRetries</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">numMinDelayRetries</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">backoffFunction</span>: <span class="hljs-string">"linear"</span>,
            },
            <span class="hljs-attr">disableSubscriptionOverrides</span>: <span class="hljs-literal">false</span>,
          },
        },
      },
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-sns/interfaces/createtopiccommandinput.html">CreateTopicCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Backup/VaultNotification.md">Backup Vault Notification</a></li>
<li><a href="../Budgets/Budget.md">Budgets Budget</a></li>
<li><a href="../CloudTrail/Trail.md">CloudTrail Trail</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch MetricAlarm</a></li>
<li><a href="../CloudWatchEvents/Target.md">CloudWatchEvent Target</a></li>
<li><a href="../ElastiCache/Cluster.md">ElastiCache Cluster</a></li>
<li><a href="./Subscription.md">SNS Subscription</a></li>
<li><a href="../SQS/Queue.md">SQS Queue</a></li>
<li><a href="../StepFunctions/StateMachine.md">StepFunctions StateMachine</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SNS/sns-simple">Simple example</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppSync/graphql-alarm">graphql-alarm</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Budgets/budget-simple">budgets</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudWatch/alarm-stop-ec2">alarm-stop-ec2</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/Route53/health-check">Route53 health check</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/S3/s3-sns">s3 sns</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sfn-sns">serverless-patterns sfn-sns</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/StepFunctions/sns-lambda">serverless-patterns sns-lambda</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/SNS/sns-sqs">serverless-patterns sns-sqs</a></li>
</ul>
<h2 id="list">List</h2>
<p>The topics can be filtered with the <em>Topic</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Topic
" style="position: relative;">gc l -t Topic
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SNS::Topic from aws                                                                         │
├───────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-topic                                                                                │
│ managedByUs: Yes                                                                              │
│ live:                                                                                         │
│   Attributes:                                                                                 │
│     Policy:                                                                                   │
│       Version: 2008-10-17                                                                     │
│       Id: __default_policy_ID                                                                 │
│       Statement:                                                                              │
│         - Sid: __default_statement_ID                                                         │
│           Effect: Allow                                                                       │
│           Principal:                                                                          │
│             AWS: *                                                                            │
│           Action:                                                                             │
│             - &quot;SNS:GetTopicAttributes&quot;                                                        │
│             - &quot;SNS:SetTopicAttributes&quot;                                                        │
│             - &quot;SNS:AddPermission&quot;                                                             │
│             - &quot;SNS:RemovePermission&quot;                                                          │
│             - &quot;SNS:DeleteTopic&quot;                                                               │
│             - &quot;SNS:Subscribe&quot;                                                                 │
│             - &quot;SNS:ListSubscriptionsByTopic&quot;                                                  │
│             - &quot;SNS:Publish&quot;                                                                   │
│           Resource: arn:aws:sns:us-east-1:840541460064:my-topic                               │
│           Condition:                                                                          │
│             StringEquals:                                                                     │
│               AWS:SourceOwner: 840541460064                                                   │
│     Owner: 840541460064                                                                       │
│     SubscriptionsPending: 0                                                                   │
│     TopicArn: arn:aws:sns:us-east-1:840541460064:my-topic                                     │
│     SubscriptionsConfirmed: 0                                                                 │
│     DisplayName: My Topic                                                                     │
│     DeliveryPolicy:                                                                           │
│       http:                                                                                   │
│         defaultHealthyRetryPolicy:                                                            │
│           minDelayTarget: 20                                                                  │
│           maxDelayTarget: 20                                                                  │
│           numRetries: 3                                                                       │
│           numMaxDelayRetries: 0                                                               │
│           numNoDelayRetries: 0                                                                │
│           numMinDelayRetries: 0                                                               │
│           backoffFunction: linear                                                             │
│         disableSubscriptionOverrides: false                                                   │
│     SubscriptionsDeleted: 0                                                                   │
│   Tags:                                                                                       │
│     - Key: gc-created-by-provider                                                             │
│       Value: aws                                                                              │
│     - Key: gc-managed-by                                                                      │
│       Value: grucloud                                                                         │
│     - Key: gc-project-name                                                                    │
│       Value: sns-simple                                                                       │
│     - Key: gc-stage                                                                           │
│       Value: dev                                                                              │
│     - Key: mykey                                                                              │
│       Value: myvalue                                                                          │
│     - Key: Name                                                                               │
│       Value: my-topic                                                                         │
│                                                                                               │
└───────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                          │
├────────────┬─────────────────────────────────────────────────────────────────────────────────┤
│ SNS::Topic │ my-topic                                                                        │
└────────────┴─────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Topic&quot; executed in 6s, 116 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 SNS::Topic from aws                                                                         │
├───────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: my-topic                                                                                │
│ managedByUs: Yes                                                                              │
│ live:                                                                                         │
│   Attributes:                                                                                 │
│     Policy:                                                                                   │
│       Version: 2008-10-17                                                                     │
│       Id: __default_policy_ID                                                                 │
│       Statement:                                                                              │
│         - Sid: __default_statement_ID                                                         │
│           Effect: Allow                                                                       │
│           Principal:                                                                          │
│             AWS: *                                                                            │
│           Action:                                                                             │
│             - "SNS:GetTopicAttributes"                                                        │
│             - "SNS:SetTopicAttributes"                                                        │
│             - "SNS:AddPermission"                                                             │
│             - "SNS:RemovePermission"                                                          │
│             - "SNS:DeleteTopic"                                                               │
│             - "SNS:Subscribe"                                                                 │
│             - "SNS:ListSubscriptionsByTopic"                                                  │
│             - "SNS:Publish"                                                                   │
│           Resource: arn:aws:sns:us-east-1:840541460064:my-topic                               │
│           Condition:                                                                          │
│             StringEquals:                                                                     │
│               AWS:SourceOwner: 840541460064                                                   │
│     Owner: 840541460064                                                                       │
│     SubscriptionsPending: 0                                                                   │
│     TopicArn: arn:aws:sns:us-east-1:840541460064:my-topic                                     │
│     SubscriptionsConfirmed: 0                                                                 │
│     DisplayName: My Topic                                                                     │
│     DeliveryPolicy:                                                                           │
│       http:                                                                                   │
│         defaultHealthyRetryPolicy:                                                            │
│           minDelayTarget: 20                                                                  │
│           maxDelayTarget: 20                                                                  │
│           numRetries: 3                                                                       │
│           numMaxDelayRetries: 0                                                               │
│           numNoDelayRetries: 0                                                                │
│           numMinDelayRetries: 0                                                               │
│           backoffFunction: linear                                                             │
│         disableSubscriptionOverrides: false                                                   │
│     SubscriptionsDeleted: 0                                                                   │
│   Tags:                                                                                       │
│     - Key: gc-created-by-provider                                                             │
│       Value: aws                                                                              │
│     - Key: gc-managed-by                                                                      │
│       Value: grucloud                                                                         │
│     - Key: gc-project-name                                                                    │
│       Value: sns-simple                                                                       │
│     - Key: gc-stage                                                                           │
│       Value: dev                                                                              │
│     - Key: mykey                                                                              │
│       Value: myvalue                                                                          │
│     - Key: Name                                                                               │
│       Value: my-topic                                                                         │
│                                                                                               │
└───────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                          │
├────────────┬─────────────────────────────────────────────────────────────────────────────────┤
│ SNS::Topic │ my-topic                                                                        │
└────────────┴─────────────────────────────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Topic" executed in 6s, 116 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

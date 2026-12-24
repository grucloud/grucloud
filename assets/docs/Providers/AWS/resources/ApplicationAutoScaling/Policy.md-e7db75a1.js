// docs/Providers/AWS/resources/ApplicationAutoScaling/Policy.md
var frontmatter = {
	"id": "Policy",
	"title": "Policy"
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
var contentHtml = `<h1 id="policy">Policy</h1>
<p>Manages a <a href="https://console.aws.amazon.com/awsautoscaling/home#dashboard">Application Auto Scaling Policy</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Policy&quot;,
    group: &quot;ApplicationAutoScaling&quot;,
    properties: ({}) => ({
      PolicyName: &quot;\$my-table-scaling-policy&quot;,
      PolicyType: &quot;TargetTrackingScaling&quot;,
      ResourceId: &quot;table/my-table&quot;,
      ScalableDimension: &quot;dynamodb:table:WriteCapacityUnits&quot;,
      ServiceNamespace: &quot;dynamodb&quot;,
      TargetTrackingScalingPolicyConfiguration: {
        PredefinedMetricSpecification: {
          PredefinedMetricType: &quot;DynamoDBWriteCapacityUtilization&quot;,
        },
        TargetValue: 70,
      },
    }),
    dependencies: ({}) => ({
      target: &quot;table/my-table::dynamodb:table:WriteCapacityUnits&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Policy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApplicationAutoScaling"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">PolicyName</span>: <span class="hljs-string">"\$my-table-scaling-policy"</span>,
      <span class="hljs-title class_">PolicyType</span>: <span class="hljs-string">"TargetTrackingScaling"</span>,
      <span class="hljs-title class_">ResourceId</span>: <span class="hljs-string">"table/my-table"</span>,
      <span class="hljs-title class_">ScalableDimension</span>: <span class="hljs-string">"dynamodb:table:WriteCapacityUnits"</span>,
      <span class="hljs-title class_">ServiceNamespace</span>: <span class="hljs-string">"dynamodb"</span>,
      <span class="hljs-title class_">TargetTrackingScalingPolicyConfiguration</span>: {
        <span class="hljs-title class_">PredefinedMetricSpecification</span>: {
          <span class="hljs-title class_">PredefinedMetricType</span>: <span class="hljs-string">"DynamoDBWriteCapacityUtilization"</span>,
        },
        <span class="hljs-title class_">TargetValue</span>: <span class="hljs-number">70</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">target</span>: <span class="hljs-string">"table/my-table::dynamodb:table:WriteCapacityUnits"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-application-auto-scaling/interfaces/putscalingpolicycommandinput.html">PutScalingPolicyCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Target.md">ApplicationAutoScaling Target</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApplicationAutoScaling/appautoscaling-dynamodb">appautoscaling-dynamodb</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ApplicationAutoScaling::Policy
" style="position: relative;">gc l -t ApplicationAutoScaling::Policy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 ApplicationAutoScaling::Policy from aws                                                  │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb:table:ReadCapacityUnits::\$my-table-scaling-policy                           │
│ managedByUs: NO                                                                            │
│ live:                                                                                      │
│   Alarms: []                                                                               │
│   CreationTime: 2022-07-09T17:49:01.270Z                                                   │
│   PolicyARN: arn:aws:autoscaling:us-east-1:840541460064:scalingPolicy:ca928ab9-af86-4afa-… │
│   PolicyName: \$my-table-scaling-policy                                                     │
│   PolicyType: TargetTrackingScaling                                                        │
│   ResourceId: table/my-table                                                               │
│   ScalableDimension: dynamodb:table:ReadCapacityUnits                                      │
│   ServiceNamespace: dynamodb                                                               │
│   TargetTrackingScalingPolicyConfiguration:                                                │
│     PredefinedMetricSpecification:                                                         │
│       PredefinedMetricType: DynamoDBReadCapacityUtilization                                │
│     TargetValue: 70                                                                        │
│                                                                                            │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb:table:WriteCapacityUnits::\$my-table-scaling-policy                          │
│ managedByUs: NO                                                                            │
│ live:                                                                                      │
│   Alarms: []                                                                               │
│   CreationTime: 2022-07-09T17:49:02.577Z                                                   │
│   PolicyARN: arn:aws:autoscaling:us-east-1:840541460064:scalingPolicy:1ae2aff9-cff1-4783-… │
│   PolicyName: \$my-table-scaling-policy                                                     │
│   PolicyType: TargetTrackingScaling                                                        │
│   ResourceId: table/my-table                                                               │
│   ScalableDimension: dynamodb:table:WriteCapacityUnits                                     │
│   ServiceNamespace: dynamodb                                                               │
│   TargetTrackingScalingPolicyConfiguration:                                                │
│     PredefinedMetricSpecification:                                                         │
│       PredefinedMetricType: DynamoDBWriteCapacityUtilization                               │
│     TargetValue: 70                                                                        │
│                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                       │
├────────────────────────────────┬──────────────────────────────────────────────────────────┤
│ ApplicationAutoScaling::Policy │ dynamodb:table:ReadCapacityUnits::\$my-table-scaling-pol… │
│                                │ dynamodb:table:WriteCapacityUnits::\$my-table-scaling-po… │
└────────────────────────────────┴──────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t ApplicationAutoScaling::Policy&quot; executed in 3s, 106 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────────────────┐
│ 2 ApplicationAutoScaling::Policy from aws                                                  │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb:table:ReadCapacityUnits::\$my-table-scaling-policy                           │
│ managedByUs: NO                                                                            │
│ live:                                                                                      │
│   Alarms: []                                                                               │
│   CreationTime: 2022-07-09T17:49:01.270Z                                                   │
│   PolicyARN: arn:aws:autoscaling:us-east-1:840541460064:scalingPolicy:ca928ab9-af86-4afa-… │
│   PolicyName: \$my-table-scaling-policy                                                     │
│   PolicyType: TargetTrackingScaling                                                        │
│   ResourceId: table/my-table                                                               │
│   ScalableDimension: dynamodb:table:ReadCapacityUnits                                      │
│   ServiceNamespace: dynamodb                                                               │
│   TargetTrackingScalingPolicyConfiguration:                                                │
│     PredefinedMetricSpecification:                                                         │
│       PredefinedMetricType: DynamoDBReadCapacityUtilization                                │
│     TargetValue: 70                                                                        │
│                                                                                            │
├────────────────────────────────────────────────────────────────────────────────────────────┤
│ name: dynamodb:table:WriteCapacityUnits::\$my-table-scaling-policy                          │
│ managedByUs: NO                                                                            │
│ live:                                                                                      │
│   Alarms: []                                                                               │
│   CreationTime: 2022-07-09T17:49:02.577Z                                                   │
│   PolicyARN: arn:aws:autoscaling:us-east-1:840541460064:scalingPolicy:1ae2aff9-cff1-4783-… │
│   PolicyName: \$my-table-scaling-policy                                                     │
│   PolicyType: TargetTrackingScaling                                                        │
│   ResourceId: table/my-table                                                               │
│   ScalableDimension: dynamodb:table:WriteCapacityUnits                                     │
│   ServiceNamespace: dynamodb                                                               │
│   TargetTrackingScalingPolicyConfiguration:                                                │
│     PredefinedMetricSpecification:                                                         │
│       PredefinedMetricType: DynamoDBWriteCapacityUtilization                               │
│     TargetValue: 70                                                                        │
│                                                                                            │
└────────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                       │
├────────────────────────────────┬──────────────────────────────────────────────────────────┤
│ ApplicationAutoScaling::Policy │ dynamodb:table:ReadCapacityUnits::\$my-table-scaling-pol… │
│                                │ dynamodb:table:WriteCapacityUnits::\$my-table-scaling-po… │
└────────────────────────────────┴──────────────────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t ApplicationAutoScaling::Policy" executed in 3s, 106 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

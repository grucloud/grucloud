// docs/Providers/AWS/resources/ApplicationAutoScaling/Target.md
var frontmatter = {
	"id": "Target",
	"title": "Target"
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
var contentHtml = `<h1 id="target">Target</h1>
<p>Manages a <a href="https://console.aws.amazon.com/awsautoscaling/home#dashboard">Application Auto Scaling Target</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Target&quot;,
    group: &quot;ApplicationAutoScaling&quot;,
    properties: ({}) => ({
      MaxCapacity: 10,
      MinCapacity: 1,
      ResourceId: &quot;table/my-table&quot;,
      ScalableDimension: &quot;dynamodb:table:ReadCapacityUnits&quot;,
      ServiceNamespace: &quot;dynamodb&quot;,
    }),
    dependencies: ({}) => ({
      dynamoDbTable: &quot;my-table&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Target"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ApplicationAutoScaling"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">MaxCapacity</span>: <span class="hljs-number">10</span>,
      <span class="hljs-title class_">MinCapacity</span>: <span class="hljs-number">1</span>,
      <span class="hljs-title class_">ResourceId</span>: <span class="hljs-string">"table/my-table"</span>,
      <span class="hljs-title class_">ScalableDimension</span>: <span class="hljs-string">"dynamodb:table:ReadCapacityUnits"</span>,
      <span class="hljs-title class_">ServiceNamespace</span>: <span class="hljs-string">"dynamodb"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">dynamoDbTable</span>: <span class="hljs-string">"my-table"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-application-auto-scaling/interfaces/registerscalabletargetcommandinput.html">RegisterScalableTargetCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../AppStream/Fleet.md">AppStream Fleet</a></li>
<li><a href="../Comprehend/DocumentClassifierEndpoint.md">Comprehend Document Classifier Endpoint</a></li>
<li><a href="../Comprehend/EntityRecognizerEndpoint.md">Comprehend Entity Recognizer Endpoint</a></li>
<li><a href="../DynamoDB/Table.md">DynamoDB Table</a></li>
<li><a href="../ECS/Service.md">ECS Service</a></li>
<li><a href="../EC2/SpotFleet.md">EC2 Spot Fleet</a></li>
<li><a href="../ElastiCache/ReplicationGroup.md">ElastiCache Replication Group</a></li>
<li><a href="../EMR/Cluster.md">EMR Cluster</a></li>
<li><a href="../Keyspaces/Table.md">Keyspaces Table</a></li>
<li><a href="../Lambda/Function.md">Lambda Function</a></li>
<li><a href="../Neptune/Cluster.md">Neptune Cluster</a></li>
<li><a href="../MSK/Cluster.md">MSK Cluster</a></li>
<li><a href="../RDS/DBCluster.md">RDS Cluster</a></li>
<li><a href="../SageMaker/endpoint.md">SageMaker Endpoint</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Policy.md">ApplicationAutoScaling Policy</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApplicationAutoScaling/appautoscaling-dynamodb">appautoscaling-dynamodb</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t ApplicationAutoScaling::Target
" style="position: relative;">gc l -t ApplicationAutoScaling::Target
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 2 ApplicationAutoScaling::Target from aws                                     │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: table/my-table::dynamodb:table:ReadCapacityUnits                        │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   CreationTime: 2022-11-06T01:31:32.146Z                                      │
│   MaxCapacity: 10                                                             │
│   MinCapacity: 1                                                              │
│   ResourceId: table/my-table                                                  │
│   RoleARN: arn:aws:iam::840541460064:role/aws-service-role/dynamodb.applicat… │
│   ScalableDimension: dynamodb:table:ReadCapacityUnits                         │
│   ServiceNamespace: dynamodb                                                  │
│   SuspendedState:                                                             │
│     DynamicScalingInSuspended: false                                          │
│     DynamicScalingOutSuspended: false                                         │
│     ScheduledScalingSuspended: false                                          │
│                                                                               │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: table/my-table::dynamodb:table:WriteCapacityUnits                       │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   CreationTime: 2022-11-06T01:31:32.121Z                                      │
│   MaxCapacity: 10                                                             │
│   MinCapacity: 1                                                              │
│   ResourceId: table/my-table                                                  │
│   RoleARN: arn:aws:iam::840541460064:role/aws-service-role/dynamodb.applicat… │
│   ScalableDimension: dynamodb:table:WriteCapacityUnits                        │
│   ServiceNamespace: dynamodb                                                  │
│   SuspendedState:                                                             │
│     DynamicScalingInSuspended: false                                          │
│     DynamicScalingOutSuspended: false                                         │
│     ScheduledScalingSuspended: false                                          │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├────────────────────────────────┬─────────────────────────────────────────────┤
│ ApplicationAutoScaling::Target │ table/my-table::dynamodb:table:ReadCapacit… │
│                                │ table/my-table::dynamodb:table:WriteCapaci… │
└────────────────────────────────┴─────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command &quot;gc l -t ApplicationAutoScaling::Target&quot; executed in 2s, 167 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────────────────────┐
│ 2 ApplicationAutoScaling::Target from aws                                     │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: table/my-table::dynamodb:table:ReadCapacityUnits                        │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   CreationTime: 2022-11-06T01:31:32.146Z                                      │
│   MaxCapacity: 10                                                             │
│   MinCapacity: 1                                                              │
│   ResourceId: table/my-table                                                  │
│   RoleARN: arn:aws:iam::840541460064:role/aws-service-role/dynamodb.applicat… │
│   ScalableDimension: dynamodb:table:ReadCapacityUnits                         │
│   ServiceNamespace: dynamodb                                                  │
│   SuspendedState:                                                             │
│     DynamicScalingInSuspended: false                                          │
│     DynamicScalingOutSuspended: false                                         │
│     ScheduledScalingSuspended: false                                          │
│                                                                               │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: table/my-table::dynamodb:table:WriteCapacityUnits                       │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   CreationTime: 2022-11-06T01:31:32.121Z                                      │
│   MaxCapacity: 10                                                             │
│   MinCapacity: 1                                                              │
│   ResourceId: table/my-table                                                  │
│   RoleARN: arn:aws:iam::840541460064:role/aws-service-role/dynamodb.applicat… │
│   ScalableDimension: dynamodb:table:WriteCapacityUnits                        │
│   ServiceNamespace: dynamodb                                                  │
│   SuspendedState:                                                             │
│     DynamicScalingInSuspended: false                                          │
│     DynamicScalingOutSuspended: false                                         │
│     ScheduledScalingSuspended: false                                          │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                          │
├────────────────────────────────┬─────────────────────────────────────────────┤
│ ApplicationAutoScaling::Target │ table/my-table::dynamodb:table:ReadCapacit… │
│                                │ table/my-table::dynamodb:table:WriteCapaci… │
└────────────────────────────────┴─────────────────────────────────────────────┘
2 resources, 1 type, 1 provider
Command "gc l -t ApplicationAutoScaling::Target" executed in 2s, 167 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

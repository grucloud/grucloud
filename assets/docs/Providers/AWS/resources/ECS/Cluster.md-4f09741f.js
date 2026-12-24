// docs/Providers/AWS/resources/ECS/Cluster.md
var frontmatter = {
	"id": "Cluster",
	"title": "Cluster"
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
var contentHtml = `<h1 id="cluster">Cluster</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#/clusters">ECS Cluster</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Cluster&quot;,
    group: &quot;ECS&quot;,
    properties: () => ({
      clusterName: &quot;cluster&quot;,
      settings: [
        {
          name: &quot;containerInsights&quot;,
          value: &quot;disabled&quot;,
        },
      ],
    }),
    dependencies: () => ({
      capacityProviders: [&quot;cp&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Cluster"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">clusterName</span>: <span class="hljs-string">"cluster"</span>,
      <span class="hljs-attr">settings</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"containerInsights"</span>,
          <span class="hljs-attr">value</span>: <span class="hljs-string">"disabled"</span>,
        },
      ],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">capacityProviders</span>: [<span class="hljs-string">"cp"</span>],
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/createclustercommandinput.html">CreateClusterCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./CapacityProvider.md">Capacity Provider</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
<li><a href="../CloudWatchLogs/LogGroup.md">CloudWatchLogs LogGroup</a></li>
<li><a href="../S3/Bucket.md">S3 Bucket</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Batch/ComputeEnvironment.md">Batch ComputeEnvironment</a></li>
<li><a href="./TaskSet.md">ECS TaskSet</a></li>
<li><a href="../CodeDeploy/DeploymentGroup.md">CodeDeploy DeploymentGroup</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/ecs-simple">Simple example</a></li>
<li>[aws-cdk-examples/application-load-balancer-fargate-service]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service">https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service</a>)</li>
<li>[serverless-patterns/apigw-fargate-cdk]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk</a>)</li>
<li>[serverless-patterns/apigw-vpclink-pvt-alb]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb</a>)</li>
<li>[serverless-patterns/fargate-aurora-serverless-cdk]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk</a>)</li>
<li>[serverless-patterns/fargate-eventbridge]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge">https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge</a>)</li>
</ul>
<h2 id="list">List</h2>
<p>The clusters can be filtered with the <em>ECS::Cluster</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ECS::Cluster
" style="position: relative;">gc l -t ECS::Cluster
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 23/23
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::Cluster from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: cluster                                                                 │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   clusterArn: arn:aws:ecs:eu-west-2:840541460064:cluster/cluster              │
│   clusterName: cluster                                                        │
│   status: ACTIVE                                                              │
│   registeredContainerInstancesCount: 1                                        │
│   runningTasksCount: 1                                                        │
│   pendingTasksCount: 0                                                        │
│   activeServicesCount: 1                                                      │
│   statistics:                                                                 │
│     - name: runningEC2TasksCount                                              │
│       value: 1                                                                │
│     - name: runningFargateTasksCount                                          │
│       value: 0                                                                │
│     - name: pendingEC2TasksCount                                              │
│       value: 0                                                                │
│     - name: pendingFargateTasksCount                                          │
│       value: 0                                                                │
│     - name: runningExternalTasksCount                                         │
│       value: 0                                                                │
│     - name: pendingExternalTasksCount                                         │
│       value: 0                                                                │
│     - name: activeEC2ServiceCount                                             │
│       value: 1                                                                │
│     - name: activeFargateServiceCount                                         │
│       value: 0                                                                │
│     - name: drainingEC2ServiceCount                                           │
│       value: 0                                                                │
│     - name: drainingFargateServiceCount                                       │
│       value: 0                                                                │
│     - name: activeExternalServiceCount                                        │
│       value: 0                                                                │
│     - name: drainingExternalServiceCount                                      │
│       value: 0                                                                │
│   tags:                                                                       │
│     - key: gc-created-by-provider                                             │
│       value: aws                                                              │
│     - key: gc-managed-by                                                      │
│       value: grucloud                                                         │
│     - key: gc-project-name                                                    │
│       value: example-grucloud-ecs-simple                                      │
│     - key: gc-stage                                                           │
│       value: dev                                                              │
│     - key: Name                                                               │
│       value: cluster                                                          │
│   settings:                                                                   │
│     - name: containerInsights                                                 │
│       value: enabled                                                          │
│   capacityProviders:                                                          │
│     - &quot;cp&quot;                                                                    │
│   defaultCapacityProviderStrategy: []                                         │
│   attachments:                                                                │
│     - id: 8c350eb4-7aa6-4881-8336-54abaeb534c1                                │
│       type: asp                                                               │
│       status: CREATED                                                         │
│       details:                                                                │
│         - name: capacityProviderName                                          │
│           value: cp                                                           │
│         - name: scalingPlanName                                               │
│           value: ECSManagedAutoScalingPlan-3124ced1-b8c9-4225-bd28-0df041bed… │
│   attachmentsStatus: UPDATE_COMPLETE                                          │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::Cluster                   │ cluster                                 │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 23/23
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::Cluster from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: cluster                                                                 │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   clusterArn: arn:aws:ecs:eu-west-2:840541460064:cluster/cluster              │
│   clusterName: cluster                                                        │
│   status: ACTIVE                                                              │
│   registeredContainerInstancesCount: 1                                        │
│   runningTasksCount: 1                                                        │
│   pendingTasksCount: 0                                                        │
│   activeServicesCount: 1                                                      │
│   statistics:                                                                 │
│     - name: runningEC2TasksCount                                              │
│       value: 1                                                                │
│     - name: runningFargateTasksCount                                          │
│       value: 0                                                                │
│     - name: pendingEC2TasksCount                                              │
│       value: 0                                                                │
│     - name: pendingFargateTasksCount                                          │
│       value: 0                                                                │
│     - name: runningExternalTasksCount                                         │
│       value: 0                                                                │
│     - name: pendingExternalTasksCount                                         │
│       value: 0                                                                │
│     - name: activeEC2ServiceCount                                             │
│       value: 1                                                                │
│     - name: activeFargateServiceCount                                         │
│       value: 0                                                                │
│     - name: drainingEC2ServiceCount                                           │
│       value: 0                                                                │
│     - name: drainingFargateServiceCount                                       │
│       value: 0                                                                │
│     - name: activeExternalServiceCount                                        │
│       value: 0                                                                │
│     - name: drainingExternalServiceCount                                      │
│       value: 0                                                                │
│   tags:                                                                       │
│     - key: gc-created-by-provider                                             │
│       value: aws                                                              │
│     - key: gc-managed-by                                                      │
│       value: grucloud                                                         │
│     - key: gc-project-name                                                    │
│       value: example-grucloud-ecs-simple                                      │
│     - key: gc-stage                                                           │
│       value: dev                                                              │
│     - key: Name                                                               │
│       value: cluster                                                          │
│   settings:                                                                   │
│     - name: containerInsights                                                 │
│       value: enabled                                                          │
│   capacityProviders:                                                          │
│     - "cp"                                                                    │
│   defaultCapacityProviderStrategy: []                                         │
│   attachments:                                                                │
│     - id: 8c350eb4-7aa6-4881-8336-54abaeb534c1                                │
│       type: asp                                                               │
│       status: CREATED                                                         │
│       details:                                                                │
│         - name: capacityProviderName                                          │
│           value: cp                                                           │
│         - name: scalingPlanName                                               │
│           value: ECSManagedAutoScalingPlan-3124ced1-b8c9-4225-bd28-0df041bed… │
│   attachmentsStatus: UPDATE_COMPLETE                                          │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::Cluster                   │ cluster                                 │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

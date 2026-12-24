// docs/Providers/AWS/resources/ECS/Service.md
var frontmatter = {
	"id": "Service",
	"title": "Service"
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
var contentHtml = `<h1 id="service">Service</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#/clusters">ECS Service</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;ECS&quot;,
    properties: () => ({
      serviceName: &quot;service-nginx&quot;,
      launchType: &quot;EC2&quot;,
      desiredCount: 2,
      deploymentConfiguration: {
        deploymentCircuitBreaker: {
          enable: false,
          rollback: false,
        },
        maximumPercent: 200,
        minimumHealthyPercent: 100,
      },
      placementConstraints: [],
      placementStrategy: [
        {
          type: &quot;spread&quot;,
          field: &quot;attribute:ecs.availability-zone&quot;,
        },
        {
          type: &quot;spread&quot;,
          field: &quot;instanceId&quot;,
        },
      ],
      schedulingStrategy: &quot;REPLICA&quot;,
      enableECSManagedTags: true,
      enableExecuteCommand: false,
    }),
    dependencies: () => ({
      cluster: &quot;cluster&quot;,
      taskDefinition: &quot;nginx&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">serviceName</span>: <span class="hljs-string">"service-nginx"</span>,
      <span class="hljs-attr">launchType</span>: <span class="hljs-string">"EC2"</span>,
      <span class="hljs-attr">desiredCount</span>: <span class="hljs-number">2</span>,
      <span class="hljs-attr">deploymentConfiguration</span>: {
        <span class="hljs-attr">deploymentCircuitBreaker</span>: {
          <span class="hljs-attr">enable</span>: <span class="hljs-literal">false</span>,
          <span class="hljs-attr">rollback</span>: <span class="hljs-literal">false</span>,
        },
        <span class="hljs-attr">maximumPercent</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">minimumHealthyPercent</span>: <span class="hljs-number">100</span>,
      },
      <span class="hljs-attr">placementConstraints</span>: [],
      <span class="hljs-attr">placementStrategy</span>: [
        {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"spread"</span>,
          <span class="hljs-attr">field</span>: <span class="hljs-string">"attribute:ecs.availability-zone"</span>,
        },
        {
          <span class="hljs-attr">type</span>: <span class="hljs-string">"spread"</span>,
          <span class="hljs-attr">field</span>: <span class="hljs-string">"instanceId"</span>,
        },
      ],
      <span class="hljs-attr">schedulingStrategy</span>: <span class="hljs-string">"REPLICA"</span>,
      <span class="hljs-attr">enableECSManagedTags</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">enableExecuteCommand</span>: <span class="hljs-literal">false</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">cluster</span>: <span class="hljs-string">"cluster"</span>,
      <span class="hljs-attr">taskDefinition</span>: <span class="hljs-string">"nginx"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/createservicecommandinput.html">CreateServiceCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Cluster.md">Cluster</a></li>
<li><a href="./TaskDefinition.md">TaskDefinition</a></li>
<li><a href="../ElasticLoadBalancingV2/TargetGroup.md">ElasticLoadBalancingV2 TargetGroup</a></li>
<li><a href="../EC2/SecurityGroup.md">Security Group</a></li>
<li><a href="../EC2/Subnet.md">Subnet</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../ApplicationAutoScaling/Target.md">ApplicationAutoScaling Target</a></li>
<li><a href="../CodeDeploy/DeploymentGroup.md">CodeDeploy DeploymentGroup</a></li>
<li><a href="./TaskSet.md">ECS TaskSet</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/ecs-simple">Simple example</a></p>
</li>
<li>
<p>[aws-cdk-examples/application-load-balancer-fargate-service]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service">https://github.com/grucloud/grucloud/tree/main/examples/aws/aws-cdk-examples/application-load-balancer-fargate-service</a>)</p>
</li>
<li>
<p>[serverless-patterns/apigw-fargate-cdk]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk">https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-fargate-cdk</a>)</p>
</li>
<li>
<p>[serverless-patterns/apigw-vpclink-pvt-alb]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb">https://github.com/grucloud/grucloud/tree/main/examples/aws/ApiGatewayV2/apigw-vpclink-pvt-alb</a>)</p>
</li>
<li>
<p>[serverless-patterns/fargate-aurora-serverless-cdk]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk">https://github.com/grucloud/grucloud/tree/main/examples/aws/RDS/fargate-aurora-serverless-cdk</a>)</p>
</li>
<li>
<p>[serverless-patterns/fargate-eventbridge]((<a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge">https://github.com/grucloud/grucloud/tree/main/examples/aws/ECS/fargate-eventbridge</a>)</p>
</li>
</ul>
<h2 id="list">List</h2>
<p>The ECS services can be filtered with the <em>Service</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ECS::Service
" style="position: relative;">gc l -t ECS::Service
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 25/25
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::Service from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: service-nginx                                                           │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   serviceArn: arn:aws:ecs:eu-west-2:840541460064:service/cluster/service-ngi… │
│   serviceName: service-nginx                                                  │
│   clusterArn: arn:aws:ecs:eu-west-2:840541460064:cluster/cluster              │
│   loadBalancers: []                                                           │
│   serviceRegistries: []                                                       │
│   status: ACTIVE                                                              │
│   desiredCount: 1                                                             │
│   runningCount: 1                                                             │
│   pendingCount: 0                                                             │
│   launchType: EC2                                                             │
│   taskDefinition: arn:aws:ecs:eu-west-2:840541460064:task-definition/nginx:47 │
│   deploymentConfiguration:                                                    │
│     deploymentCircuitBreaker:                                                 │
│       enable: false                                                           │
│       rollback: false                                                         │
│     maximumPercent: 200                                                       │
│     minimumHealthyPercent: 100                                                │
│   deployments:                                                                │
│     - id: ecs-svc/7147023744074056707                                         │
│       status: PRIMARY                                                         │
│       taskDefinition: arn:aws:ecs:eu-west-2:840541460064:task-definition/ngi… │
│       desiredCount: 1                                                         │
│       pendingCount: 0                                                         │
│       runningCount: 1                                                         │
│       failedTasks: 0                                                          │
│       createdAt: 2021-09-03T13:41:13.681Z                                     │
│       updatedAt: 2021-09-03T13:42:33.232Z                                     │
│       launchType: EC2                                                         │
│       rolloutState: COMPLETED                                                 │
│       rolloutStateReason: ECS deployment ecs-svc/7147023744074056707 complet… │
│   events:                                                                     │
│     - id: 8d36c860-4f52-43e1-bf3a-5f47bbef71d4                                │
│       createdAt: 2021-09-03T13:42:33.240Z                                     │
│       message: (service service-nginx) has reached a steady state.            │
│     - id: b05415fd-18e6-484c-bf97-342f1259e925                                │
│       createdAt: 2021-09-03T13:42:33.239Z                                     │
│       message: (service service-nginx) (deployment ecs-svc/71470237440740567… │
│     - id: 17ca843b-e785-43c3-a4af-9b147f78dfa9                                │
│       createdAt: 2021-09-03T13:42:22.559Z                                     │
│       message: (service service-nginx) has started 1 tasks: (task c6cf491773… │
│     - id: 59a6478b-ca2f-4b1f-acf8-3ca8ceb1eaa5                                │
│       createdAt: 2021-09-03T13:41:21.065Z                                     │
│       message: (service service-nginx) was unable to place a task because no… │
│   createdAt: 2021-09-03T13:41:13.681Z                                         │
│   placementConstraints: []                                                    │
│   placementStrategy:                                                          │
│     - type: spread                                                            │
│       field: attribute:ecs.availability-zone                                  │
│     - type: spread                                                            │
│       field: instanceId                                                       │
│   schedulingStrategy: REPLICA                                                 │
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
│       value: service-nginx                                                    │
│   createdBy: arn:aws:iam::840541460064:root                                   │
│   enableECSManagedTags: true                                                  │
│   propagateTags: NONE                                                         │
│   enableExecuteCommand: false                                                 │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::Service                   │ service-nginx                           │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Service&quot; executed in 15s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 25/25
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::Service from aws                                                       │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: service-nginx                                                           │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   serviceArn: arn:aws:ecs:eu-west-2:840541460064:service/cluster/service-ngi… │
│   serviceName: service-nginx                                                  │
│   clusterArn: arn:aws:ecs:eu-west-2:840541460064:cluster/cluster              │
│   loadBalancers: []                                                           │
│   serviceRegistries: []                                                       │
│   status: ACTIVE                                                              │
│   desiredCount: 1                                                             │
│   runningCount: 1                                                             │
│   pendingCount: 0                                                             │
│   launchType: EC2                                                             │
│   taskDefinition: arn:aws:ecs:eu-west-2:840541460064:task-definition/nginx:47 │
│   deploymentConfiguration:                                                    │
│     deploymentCircuitBreaker:                                                 │
│       enable: false                                                           │
│       rollback: false                                                         │
│     maximumPercent: 200                                                       │
│     minimumHealthyPercent: 100                                                │
│   deployments:                                                                │
│     - id: ecs-svc/7147023744074056707                                         │
│       status: PRIMARY                                                         │
│       taskDefinition: arn:aws:ecs:eu-west-2:840541460064:task-definition/ngi… │
│       desiredCount: 1                                                         │
│       pendingCount: 0                                                         │
│       runningCount: 1                                                         │
│       failedTasks: 0                                                          │
│       createdAt: 2021-09-03T13:41:13.681Z                                     │
│       updatedAt: 2021-09-03T13:42:33.232Z                                     │
│       launchType: EC2                                                         │
│       rolloutState: COMPLETED                                                 │
│       rolloutStateReason: ECS deployment ecs-svc/7147023744074056707 complet… │
│   events:                                                                     │
│     - id: 8d36c860-4f52-43e1-bf3a-5f47bbef71d4                                │
│       createdAt: 2021-09-03T13:42:33.240Z                                     │
│       message: (service service-nginx) has reached a steady state.            │
│     - id: b05415fd-18e6-484c-bf97-342f1259e925                                │
│       createdAt: 2021-09-03T13:42:33.239Z                                     │
│       message: (service service-nginx) (deployment ecs-svc/71470237440740567… │
│     - id: 17ca843b-e785-43c3-a4af-9b147f78dfa9                                │
│       createdAt: 2021-09-03T13:42:22.559Z                                     │
│       message: (service service-nginx) has started 1 tasks: (task c6cf491773… │
│     - id: 59a6478b-ca2f-4b1f-acf8-3ca8ceb1eaa5                                │
│       createdAt: 2021-09-03T13:41:21.065Z                                     │
│       message: (service service-nginx) was unable to place a task because no… │
│   createdAt: 2021-09-03T13:41:13.681Z                                         │
│   placementConstraints: []                                                    │
│   placementStrategy:                                                          │
│     - type: spread                                                            │
│       field: attribute:ecs.availability-zone                                  │
│     - type: spread                                                            │
│       field: instanceId                                                       │
│   schedulingStrategy: REPLICA                                                 │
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
│       value: service-nginx                                                    │
│   createdBy: arn:aws:iam::840541460064:root                                   │
│   enableECSManagedTags: true                                                  │
│   propagateTags: NONE                                                         │
│   enableExecuteCommand: false                                                 │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::Service                   │ service-nginx                           │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Service" executed in 15s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

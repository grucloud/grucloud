// docs/Providers/AWS/resources/ECS/TaskDefinition.md
var frontmatter = {
	"id": "TaskDefinition",
	"title": "Task Definition"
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
var contentHtml = `<h1 id="task-definition">Task Definition</h1>
<p>Manages an <a href="https://console.aws.amazon.com/ecs/home?#/taskDefinitions">ECS Task Definition</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TaskDefinition&quot;,
    group: &quot;ECS&quot;,
    properties: ({ config }) => ({
      containerDefinitions: [
        {
          command: [],
          cpu: 0,
          dnsSearchDomains: [],
          dnsServers: [],
          dockerLabels: {},
          dockerSecurityOptions: [],
          entryPoint: [],
          environment: [],
          environmentFiles: [],
          essential: true,
          extraHosts: [],
          image: &quot;amazon/amazon-ecs-sample&quot;,
          links: [],
          logConfiguration: {
            logDriver: &quot;awslogs&quot;,
            options: {
              &quot;awslogs-group&quot;:
                &quot;ECSServiceStack-amazonecssampleTaskDefwebLogGroup910AB31A-Aka75VsMnKfI&quot;,
              &quot;awslogs-region&quot;: \`\${config.region}\`,
              &quot;awslogs-stream-prefix&quot;: &quot;ECSServiceStack&quot;,
            },
            secretOptions: [],
          },
          mountPoints: [],
          name: &quot;web&quot;,
          portMappings: [
            {
              containerPort: 80,
              hostPort: 80,
              protocol: &quot;tcp&quot;,
            },
          ],
          secrets: [],
          systemControls: [],
          ulimits: [],
          volumesFrom: [],
        },
      ],
      cpu: &quot;512&quot;,
      family: &quot;ECSServiceStackamazonecssampleTaskDef499685C5&quot;,
      memory: &quot;1024&quot;,
      networkMode: &quot;awsvpc&quot;,
      requiresCompatibilities: [&quot;FARGATE&quot;],
    }),
    dependencies: ({}) => ({
      taskRole:
        &quot;ECSServiceStack-amazonecssampleTaskDefTaskRole527D-1JLMLL2357T0V&quot;,
      executionRole:
        &quot;ECSServiceStack-amazonecssampleTaskDefExecutionRol-1391KZSJLULK2&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TaskDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ECS"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ config }</span>) =&gt;</span> ({
      <span class="hljs-attr">containerDefinitions</span>: [
        {
          <span class="hljs-attr">command</span>: [],
          <span class="hljs-attr">cpu</span>: <span class="hljs-number">0</span>,
          <span class="hljs-attr">dnsSearchDomains</span>: [],
          <span class="hljs-attr">dnsServers</span>: [],
          <span class="hljs-attr">dockerLabels</span>: {},
          <span class="hljs-attr">dockerSecurityOptions</span>: [],
          <span class="hljs-attr">entryPoint</span>: [],
          <span class="hljs-attr">environment</span>: [],
          <span class="hljs-attr">environmentFiles</span>: [],
          <span class="hljs-attr">essential</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">extraHosts</span>: [],
          <span class="hljs-attr">image</span>: <span class="hljs-string">"amazon/amazon-ecs-sample"</span>,
          <span class="hljs-attr">links</span>: [],
          <span class="hljs-attr">logConfiguration</span>: {
            <span class="hljs-attr">logDriver</span>: <span class="hljs-string">"awslogs"</span>,
            <span class="hljs-attr">options</span>: {
              <span class="hljs-string">"awslogs-group"</span>:
                <span class="hljs-string">"ECSServiceStack-amazonecssampleTaskDefwebLogGroup910AB31A-Aka75VsMnKfI"</span>,
              <span class="hljs-string">"awslogs-region"</span>: <span class="hljs-string">\`<span class="hljs-subst">\${config.region}</span>\`</span>,
              <span class="hljs-string">"awslogs-stream-prefix"</span>: <span class="hljs-string">"ECSServiceStack"</span>,
            },
            <span class="hljs-attr">secretOptions</span>: [],
          },
          <span class="hljs-attr">mountPoints</span>: [],
          <span class="hljs-attr">name</span>: <span class="hljs-string">"web"</span>,
          <span class="hljs-attr">portMappings</span>: [
            {
              <span class="hljs-attr">containerPort</span>: <span class="hljs-number">80</span>,
              <span class="hljs-attr">hostPort</span>: <span class="hljs-number">80</span>,
              <span class="hljs-attr">protocol</span>: <span class="hljs-string">"tcp"</span>,
            },
          ],
          <span class="hljs-attr">secrets</span>: [],
          <span class="hljs-attr">systemControls</span>: [],
          <span class="hljs-attr">ulimits</span>: [],
          <span class="hljs-attr">volumesFrom</span>: [],
        },
      ],
      <span class="hljs-attr">cpu</span>: <span class="hljs-string">"512"</span>,
      <span class="hljs-attr">family</span>: <span class="hljs-string">"ECSServiceStackamazonecssampleTaskDef499685C5"</span>,
      <span class="hljs-attr">memory</span>: <span class="hljs-string">"1024"</span>,
      <span class="hljs-attr">networkMode</span>: <span class="hljs-string">"awsvpc"</span>,
      <span class="hljs-attr">requiresCompatibilities</span>: [<span class="hljs-string">"FARGATE"</span>],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">taskRole</span>:
        <span class="hljs-string">"ECSServiceStack-amazonecssampleTaskDefTaskRole527D-1JLMLL2357T0V"</span>,
      <span class="hljs-attr">executionRole</span>:
        <span class="hljs-string">"ECSServiceStack-amazonecssampleTaskDefExecutionRol-1391KZSJLULK2"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ecs/interfaces/registertaskdefinitioncommandinput.html">RegisterTaskDefinitionCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../RDS/DBCluster.md">RDS DBCluster</a></li>
<li><a href="../SecretsManager/Secret.md">SecretsManager Secret</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Service.md">ECS Service</a></li>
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
<p>The ECS services can be filtered with the <em>TaskDefinition</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t TaskDefinition
" style="position: relative;">gc l -t TaskDefinition
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::TaskDefinition from aws                                                │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: nginx                                                                   │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   taskDefinitionArn: arn:aws:ecs:eu-west-2:840541460064:task-definition/ngin… │
│   containerDefinitions:                                                       │
│     - name: nginx                                                             │
│       image: nginx                                                            │
│       cpu: 0                                                                  │
│       memory: 512                                                             │
│       portMappings:                                                           │
│         - containerPort: 80                                                   │
│           hostPort: 80                                                        │
│           protocol: tcp                                                       │
│       essential: true                                                         │
│       environment: []                                                         │
│       mountPoints: []                                                         │
│       volumesFrom: []                                                         │
│   family: nginx                                                               │
│   revision: 47                                                                │
│   volumes: []                                                                 │
│   status: ACTIVE                                                              │
│   placementConstraints: []                                                    │
│   compatibilities:                                                            │
│     - &quot;EXTERNAL&quot;                                                              │
│     - &quot;EC2&quot;                                                                   │
│   requiresCompatibilities:                                                    │
│     - &quot;EC2&quot;                                                                   │
│   registeredAt: 2021-09-03T13:40:50.297Z                                      │
│   registeredBy: arn:aws:iam::840541460064:root                                │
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
│       value: nginx                                                            │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::TaskDefinition            │ nginx                                   │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t TaskDefinition&quot; executed in 6s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌───────────────────────────────────────────────────────────────────────────────┐
│ 1 ECS::TaskDefinition from aws                                                │
├───────────────────────────────────────────────────────────────────────────────┤
│ name: nginx                                                                   │
│ managedByUs: Yes                                                              │
│ live:                                                                         │
│   taskDefinitionArn: arn:aws:ecs:eu-west-2:840541460064:task-definition/ngin… │
│   containerDefinitions:                                                       │
│     - name: nginx                                                             │
│       image: nginx                                                            │
│       cpu: 0                                                                  │
│       memory: 512                                                             │
│       portMappings:                                                           │
│         - containerPort: 80                                                   │
│           hostPort: 80                                                        │
│           protocol: tcp                                                       │
│       essential: true                                                         │
│       environment: []                                                         │
│       mountPoints: []                                                         │
│       volumesFrom: []                                                         │
│   family: nginx                                                               │
│   revision: 47                                                                │
│   volumes: []                                                                 │
│   status: ACTIVE                                                              │
│   placementConstraints: []                                                    │
│   compatibilities:                                                            │
│     - "EXTERNAL"                                                              │
│     - "EC2"                                                                   │
│   requiresCompatibilities:                                                    │
│     - "EC2"                                                                   │
│   registeredAt: 2021-09-03T13:40:50.297Z                                      │
│   registeredBy: arn:aws:iam::840541460064:root                                │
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
│       value: nginx                                                            │
│                                                                               │
└───────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────┐
│ aws                                                                      │
├────────────────────────────────┬─────────────────────────────────────────┤
│ ECS::TaskDefinition            │ nginx                                   │
└────────────────────────────────┴─────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t TaskDefinition" executed in 6s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

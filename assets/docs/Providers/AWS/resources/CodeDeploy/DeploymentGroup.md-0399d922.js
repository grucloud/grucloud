// docs/Providers/AWS/resources/CodeDeploy/DeploymentGroup.md
var frontmatter = {
	"id": "DeploymentGroup",
	"title": "DeploymentGroup"
};
var toc = { "children": [
	{
		"value": "Sample code",
		"id": "sample-code",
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="deployment-group">DeploymentGroup</h1>
<p>Manages an <a href="https://console.aws.amazon.com/codesuite/codedeploy/deployment-configs">AWS CodeDeploy DeploymentGroup</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DeploymentGroup&quot;,
    group: &quot;CodeDeploy&quot;,
    properties: ({ getId }) => ({
      applicationName: &quot;AppECS-cluster-api&quot;,
      autoRollbackConfiguration: {
        enabled: true,
        events: [&quot;DEPLOYMENT_FAILURE&quot;, &quot;DEPLOYMENT_STOP_ON_REQUEST&quot;],
      },
      blueGreenDeploymentConfiguration: {
        deploymentReadyOption: {
          actionOnTimeout: &quot;CONTINUE_DEPLOYMENT&quot;,
          waitTimeInMinutes: 0,
        },
        terminateBlueInstancesOnDeploymentSuccess: {
          action: &quot;TERMINATE&quot;,
          terminationWaitTimeInMinutes: 60,
        },
      },
      computePlatform: &quot;ECS&quot;,
      deploymentConfigName: &quot;CodeDeployDefault.ECSAllAtOnce&quot;,
      deploymentGroupName: &quot;DgpECS-cluster-api&quot;,
      deploymentStyle: {
        deploymentOption: &quot;WITH_TRAFFIC_CONTROL&quot;,
        deploymentType: &quot;BLUE_GREEN&quot;,
      },
      ecsServices: [
        {
          clusterName: \`\${getId({
            type: &quot;Cluster&quot;,
            group: &quot;ECS&quot;,
            name: &quot;cluster&quot;,
            path: &quot;name&quot;,
          })}\`,
          serviceName: \`\${getId({
            type: &quot;Service&quot;,
            group: &quot;ECS&quot;,
            name: &quot;api&quot;,
            path: &quot;name&quot;,
          })}\`,
        },
      ],
      loadBalancerInfo: {
        targetGroupPairInfoList: [
          {
            prodTrafficRoute: {
              listenerArns: [
                \`\${getId({
                  type: &quot;Listener&quot;,
                  group: &quot;ElasticLoadBalancingV2&quot;,
                  name: &quot;listener::EC2Co-EcsEl-GK4BG406T8NP::HTTP::80&quot;,
                })}\`,
              ],
            },
            targetGroups: [
              {
                name: \`\${getId({
                  type: &quot;TargetGroup&quot;,
                  group: &quot;ElasticLoadBalancingV2&quot;,
                  name: &quot;EC2Co-Defau-MMUISWY3DEAQ&quot;,
                  path: &quot;name&quot;,
                })}\`,
              },
              {
                name: \`\${getId({
                  type: &quot;TargetGroup&quot;,
                  group: &quot;ElasticLoadBalancingV2&quot;,
                  name: &quot;tg-cluste-api-2&quot;,
                  path: &quot;name&quot;,
                })}\`,
              },
            ],
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      application: &quot;AppECS-cluster-api&quot;,
      serviceRole: &quot;roleECSCodeDeploy&quot;,
      ecsServices: [&quot;api&quot;],
      ecsClusters: [&quot;cluster&quot;],
      targetGroups: [&quot;EC2Co-Defau-MMUISWY3DEAQ&quot;, &quot;tg-cluste-api-2&quot;],
      listeners: [&quot;listener::EC2Co-EcsEl-GK4BG406T8NP::HTTP::80&quot;],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DeploymentGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CodeDeploy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-attr">applicationName</span>: <span class="hljs-string">"AppECS-cluster-api"</span>,
      <span class="hljs-attr">autoRollbackConfiguration</span>: {
        <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">events</span>: [<span class="hljs-string">"DEPLOYMENT_FAILURE"</span>, <span class="hljs-string">"DEPLOYMENT_STOP_ON_REQUEST"</span>],
      },
      <span class="hljs-attr">blueGreenDeploymentConfiguration</span>: {
        <span class="hljs-attr">deploymentReadyOption</span>: {
          <span class="hljs-attr">actionOnTimeout</span>: <span class="hljs-string">"CONTINUE_DEPLOYMENT"</span>,
          <span class="hljs-attr">waitTimeInMinutes</span>: <span class="hljs-number">0</span>,
        },
        <span class="hljs-attr">terminateBlueInstancesOnDeploymentSuccess</span>: {
          <span class="hljs-attr">action</span>: <span class="hljs-string">"TERMINATE"</span>,
          <span class="hljs-attr">terminationWaitTimeInMinutes</span>: <span class="hljs-number">60</span>,
        },
      },
      <span class="hljs-attr">computePlatform</span>: <span class="hljs-string">"ECS"</span>,
      <span class="hljs-attr">deploymentConfigName</span>: <span class="hljs-string">"CodeDeployDefault.ECSAllAtOnce"</span>,
      <span class="hljs-attr">deploymentGroupName</span>: <span class="hljs-string">"DgpECS-cluster-api"</span>,
      <span class="hljs-attr">deploymentStyle</span>: {
        <span class="hljs-attr">deploymentOption</span>: <span class="hljs-string">"WITH_TRAFFIC_CONTROL"</span>,
        <span class="hljs-attr">deploymentType</span>: <span class="hljs-string">"BLUE_GREEN"</span>,
      },
      <span class="hljs-attr">ecsServices</span>: [
        {
          <span class="hljs-attr">clusterName</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Cluster"</span>,
            group: <span class="hljs-string">"ECS"</span>,
            name: <span class="hljs-string">"cluster"</span>,
            path: <span class="hljs-string">"name"</span>,
          })}</span>\`</span>,
          <span class="hljs-attr">serviceName</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Service"</span>,
            group: <span class="hljs-string">"ECS"</span>,
            name: <span class="hljs-string">"api"</span>,
            path: <span class="hljs-string">"name"</span>,
          })}</span>\`</span>,
        },
      ],
      <span class="hljs-attr">loadBalancerInfo</span>: {
        <span class="hljs-attr">targetGroupPairInfoList</span>: [
          {
            <span class="hljs-attr">prodTrafficRoute</span>: {
              <span class="hljs-attr">listenerArns</span>: [
                <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                  type: <span class="hljs-string">"Listener"</span>,
                  group: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
                  name: <span class="hljs-string">"listener::EC2Co-EcsEl-GK4BG406T8NP::HTTP::80"</span>,
                })}</span>\`</span>,
              ],
            },
            <span class="hljs-attr">targetGroups</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                  type: <span class="hljs-string">"TargetGroup"</span>,
                  group: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
                  name: <span class="hljs-string">"EC2Co-Defau-MMUISWY3DEAQ"</span>,
                  path: <span class="hljs-string">"name"</span>,
                })}</span>\`</span>,
              },
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
                  type: <span class="hljs-string">"TargetGroup"</span>,
                  group: <span class="hljs-string">"ElasticLoadBalancingV2"</span>,
                  name: <span class="hljs-string">"tg-cluste-api-2"</span>,
                  path: <span class="hljs-string">"name"</span>,
                })}</span>\`</span>,
              },
            ],
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">application</span>: <span class="hljs-string">"AppECS-cluster-api"</span>,
      <span class="hljs-attr">serviceRole</span>: <span class="hljs-string">"roleECSCodeDeploy"</span>,
      <span class="hljs-attr">ecsServices</span>: [<span class="hljs-string">"api"</span>],
      <span class="hljs-attr">ecsClusters</span>: [<span class="hljs-string">"cluster"</span>],
      <span class="hljs-attr">targetGroups</span>: [<span class="hljs-string">"EC2Co-Defau-MMUISWY3DEAQ"</span>, <span class="hljs-string">"tg-cluste-api-2"</span>],
      <span class="hljs-attr">listeners</span>: [<span class="hljs-string">"listener::EC2Co-EcsEl-GK4BG406T8NP::HTTP::80"</span>],
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">Application</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="../ECS/Cluster.md">ECS Cluster</a></li>
<li><a href="../ECS/Service.md">ECS Service</a></li>
<li><a href="../ElasticLoadBalancingV2/Listener.md">ElasticLoadBalancingV2 Listener</a></li>
<li><a href="../ElasticLoadBalancingV2/TargetGroup.md">ElasticLoadBalancingV2 TargetGroup</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-codedeploy/interfaces/createdeploymentcommandinput.html">CreateDeploymentCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodeDeploy/codedeploy-ecs">codedeploy-ecs</a></li>
</ul>
<h2 id="list">List</h2>
<p>The CodeDeploy deployment groups can be filtered with the <em>DeploymentGroup</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CodeDeploy::DeploymentGroup
" style="position: relative;">gc l -t CodeDeploy::DeploymentGroup
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeDeploy::DeploymentGroup from aws                                               │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: AppECS-cluster-api::DgpECS-cluster-api                                         │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationName: AppECS-cluster-api                                                │
│   autoRollbackConfiguration:                                                         │
│     enabled: true                                                                    │
│     events:                                                                          │
│       - &quot;DEPLOYMENT_FAILURE&quot;                                                         │
│       - &quot;DEPLOYMENT_STOP_ON_REQUEST&quot;                                                 │
│   blueGreenDeploymentConfiguration:                                                  │
│     deploymentReadyOption:                                                           │
│       actionOnTimeout: CONTINUE_DEPLOYMENT                                           │
│       waitTimeInMinutes: 0                                                           │
│     terminateBlueInstancesOnDeploymentSuccess:                                       │
│       action: TERMINATE                                                              │
│       terminationWaitTimeInMinutes: 60                                               │
│   computePlatform: ECS                                                               │
│   deploymentConfigName: CodeDeployDefault.ECSAllAtOnce                               │
│   deploymentGroupId: 75583d6c-d7fe-41ce-b2ce-c48414a87b3d                            │
│   deploymentGroupName: DgpECS-cluster-api                                            │
│   deploymentStyle:                                                                   │
│     deploymentOption: WITH_TRAFFIC_CONTROL                                           │
│     deploymentType: BLUE_GREEN                                                       │
│   ecsServices:                                                                       │
│     - clusterName: cluster                                                           │
│       serviceName: api                                                               │
│   loadBalancerInfo:                                                                  │
│     targetGroupPairInfoList:                                                         │
│       - prodTrafficRoute:                                                            │
│           listenerArns:                                                              │
│             - &quot;arn:aws:elasticloadbalancing:us-east-1:840541460064:listener/app/EC2… │
│         targetGroups:                                                                │
│           - name: EC2Co-Defau-MMUISWY3DEAQ                                           │
│           - name: tg-cluste-api-2                                                    │
│   outdatedInstancesStrategy: UPDATE                                                  │
│   serviceRoleArn: arn:aws:iam::840541460064:role/roleECSCodeDeploy                   │
│   triggerConfigurations: []                                                          │
│   tags:                                                                              │
│     - Key: gc-created-by-provider                                                    │
│       Value: aws                                                                     │
│     - Key: gc-managed-by                                                             │
│       Value: grucloud                                                                │
│     - Key: gc-project-name                                                           │
│       Value: codedeploy-ecs                                                          │
│     - Key: gc-stage                                                                  │
│       Value: dev                                                                     │
│     - Key: Name                                                                      │
│       Value: AppECS-cluster-api::DgpECS-cluster-api                                  │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────────────┬───────────────────────────────────────────────────────┤
│ CodeDeploy::DeploymentGroup │ AppECS-cluster-api::DgpECS-cluster-api                │
└─────────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CodeDeploy::DeploymentGroup&quot; executed in 8s, 126 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeDeploy::DeploymentGroup from aws                                               │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: AppECS-cluster-api::DgpECS-cluster-api                                         │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationName: AppECS-cluster-api                                                │
│   autoRollbackConfiguration:                                                         │
│     enabled: true                                                                    │
│     events:                                                                          │
│       - "DEPLOYMENT_FAILURE"                                                         │
│       - "DEPLOYMENT_STOP_ON_REQUEST"                                                 │
│   blueGreenDeploymentConfiguration:                                                  │
│     deploymentReadyOption:                                                           │
│       actionOnTimeout: CONTINUE_DEPLOYMENT                                           │
│       waitTimeInMinutes: 0                                                           │
│     terminateBlueInstancesOnDeploymentSuccess:                                       │
│       action: TERMINATE                                                              │
│       terminationWaitTimeInMinutes: 60                                               │
│   computePlatform: ECS                                                               │
│   deploymentConfigName: CodeDeployDefault.ECSAllAtOnce                               │
│   deploymentGroupId: 75583d6c-d7fe-41ce-b2ce-c48414a87b3d                            │
│   deploymentGroupName: DgpECS-cluster-api                                            │
│   deploymentStyle:                                                                   │
│     deploymentOption: WITH_TRAFFIC_CONTROL                                           │
│     deploymentType: BLUE_GREEN                                                       │
│   ecsServices:                                                                       │
│     - clusterName: cluster                                                           │
│       serviceName: api                                                               │
│   loadBalancerInfo:                                                                  │
│     targetGroupPairInfoList:                                                         │
│       - prodTrafficRoute:                                                            │
│           listenerArns:                                                              │
│             - "arn:aws:elasticloadbalancing:us-east-1:840541460064:listener/app/EC2… │
│         targetGroups:                                                                │
│           - name: EC2Co-Defau-MMUISWY3DEAQ                                           │
│           - name: tg-cluste-api-2                                                    │
│   outdatedInstancesStrategy: UPDATE                                                  │
│   serviceRoleArn: arn:aws:iam::840541460064:role/roleECSCodeDeploy                   │
│   triggerConfigurations: []                                                          │
│   tags:                                                                              │
│     - Key: gc-created-by-provider                                                    │
│       Value: aws                                                                     │
│     - Key: gc-managed-by                                                             │
│       Value: grucloud                                                                │
│     - Key: gc-project-name                                                           │
│       Value: codedeploy-ecs                                                          │
│     - Key: gc-stage                                                                  │
│       Value: dev                                                                     │
│     - Key: Name                                                                      │
│       Value: AppECS-cluster-api::DgpECS-cluster-api                                  │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────────────┬───────────────────────────────────────────────────────┤
│ CodeDeploy::DeploymentGroup │ AppECS-cluster-api::DgpECS-cluster-api                │
└─────────────────────────────┴───────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CodeDeploy::DeploymentGroup" executed in 8s, 126 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

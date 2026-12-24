// docs/Providers/AWS/resources/AppRunner/Service.md
var frontmatter = {
	"id": "Service",
	"title": "Service"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a AppRunner service from a docker image",
			"id": "create-a-app-runner-service-from-a-docker-image",
			"level": 3,
			"children": []
		}, {
			"value": "Create a AppRunner service from GitHub repository",
			"id": "create-a-app-runner-service-from-git-hub-repository",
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
var contentHtml = `<h1 id="service">Service</h1>
<p>Provides an AppRunner Service.</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-app-runner-service-from-a-docker-image">Create a AppRunner service from a docker image</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;AppRunner&quot;,
    properties: ({ getId }) => ({
      ServiceName: &quot;mock-server&quot;,
      SourceConfiguration: {
        ImageRepository: {
          ImageIdentifier: \`\${getId({
            type: &quot;Repository&quot;,
            group: &quot;ECR&quot;,
            name: &quot;grucloud/mock-server&quot;,
            path: &quot;live.repositoryUri&quot;,
          })}:latest\`,
          ImageConfiguration: {
            Port: &quot;8089&quot;,
          },
          ImageRepositoryType: &quot;ECR&quot;,
        },
        AutoDeploymentsEnabled: false,
      },
      InstanceConfiguration: {
        Cpu: &quot;1024&quot;,
        Memory: &quot;2048&quot;,
      },
      HealthCheckConfiguration: {
        Protocol: &quot;TCP&quot;,
        Path: &quot;/&quot;,
        Interval: 10,
        Timeout: 5,
        HealthyThreshold: 1,
        UnhealthyThreshold: 5,
      },
    }),
    dependencies: () => ({
      accessRole: &quot;AppRunnerECRAccessRole&quot;,
      repository: &quot;grucloud/mock-server&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppRunner"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ getId }</span>) =&gt;</span> ({
      <span class="hljs-title class_">ServiceName</span>: <span class="hljs-string">"mock-server"</span>,
      <span class="hljs-title class_">SourceConfiguration</span>: {
        <span class="hljs-title class_">ImageRepository</span>: {
          <span class="hljs-title class_">ImageIdentifier</span>: <span class="hljs-string">\`<span class="hljs-subst">\${getId({
            type: <span class="hljs-string">"Repository"</span>,
            group: <span class="hljs-string">"ECR"</span>,
            name: <span class="hljs-string">"grucloud/mock-server"</span>,
            path: <span class="hljs-string">"live.repositoryUri"</span>,
          })}</span>:latest\`</span>,
          <span class="hljs-title class_">ImageConfiguration</span>: {
            <span class="hljs-title class_">Port</span>: <span class="hljs-string">"8089"</span>,
          },
          <span class="hljs-title class_">ImageRepositoryType</span>: <span class="hljs-string">"ECR"</span>,
        },
        <span class="hljs-title class_">AutoDeploymentsEnabled</span>: <span class="hljs-literal">false</span>,
      },
      <span class="hljs-title class_">InstanceConfiguration</span>: {
        <span class="hljs-title class_">Cpu</span>: <span class="hljs-string">"1024"</span>,
        <span class="hljs-title class_">Memory</span>: <span class="hljs-string">"2048"</span>,
      },
      <span class="hljs-title class_">HealthCheckConfiguration</span>: {
        <span class="hljs-title class_">Protocol</span>: <span class="hljs-string">"TCP"</span>,
        <span class="hljs-title class_">Path</span>: <span class="hljs-string">"/"</span>,
        <span class="hljs-title class_">Interval</span>: <span class="hljs-number">10</span>,
        <span class="hljs-title class_">Timeout</span>: <span class="hljs-number">5</span>,
        <span class="hljs-title class_">HealthyThreshold</span>: <span class="hljs-number">1</span>,
        <span class="hljs-title class_">UnhealthyThreshold</span>: <span class="hljs-number">5</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">accessRole</span>: <span class="hljs-string">"AppRunnerECRAccessRole"</span>,
      <span class="hljs-attr">repository</span>: <span class="hljs-string">"grucloud/mock-server"</span>,
    }),
  },
];
</code></pre>
<h3 id="create-a-app-runner-service-from-git-hub-repository">Create a AppRunner service from GitHub repository</h3>
<pre><code class="language-js hljs" data-code="" style="position: relative;"></code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppRunner/apprunner-simple/resources.js">apprunner-simple</a></p>
</li>
<li>
<p><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppRunner/apprunner-github/resources.js">apprunner-github</a></p>
</li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apprunner/interfaces/createservicecommandinput.html">CreateServiceCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
<li><a href="./Connection.md">AppRunner Connection</a></li>
<li><a href="./VpcConnector.md">AppRunner Vpc Connector</a></li>
<li><a href="../ECR/Repository.md">ECR Repository</a></li>
<li><a href="../KMS/Key.md">KMS Key</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of AppRunner services can be displayed and filtered with the type <strong>Service</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t AppRunner::Service
" style="position: relative;">gc list -t AppRunner::Service
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::Service from aws                                            │
├──────────────────────────────────────────────────────────────────────────┤
│ name: plantuml-server                                                    │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ServiceName: plantuml-server                                           │
│   ServiceId: f104311171ce443b8b8882cf8ad84630                            │
│   ServiceArn: arn:aws:apprunner:us-east-1:840541460064:service/plantuml… │
│   ServiceUrl: 5fbpjdtpzd.us-east-1.awsapprunner.com                      │
│   CreatedAt: 2022-02-15T03:06:19.000Z                                    │
│   UpdatedAt: 2022-02-15T03:06:19.000Z                                    │
│   Status: CREATE_FAILED                                                  │
│   SourceConfiguration:                                                   │
│     ImageRepository:                                                     │
│       ImageIdentifier: 840541460064.dkr.ecr.us-east-1.amazonaws.com/pla… │
│       ImageConfiguration:                                                │
│         Port: 8080                                                       │
│       ImageRepositoryType: ECR                                           │
│     AutoDeploymentsEnabled: false                                        │
│     AuthenticationConfiguration:                                         │
│       AccessRoleArn: arn:aws:iam::840541460064:role/service-role/AppRun… │
│   InstanceConfiguration:                                                 │
│     Cpu: 1024                                                            │
│     Memory: 2048                                                         │
│   HealthCheckConfiguration:                                              │
│     Protocol: TCP                                                        │
│     Path: /                                                              │
│     Interval: 10                                                         │
│     Timeout: 5                                                           │
│     HealthyThreshold: 1                                                  │
│     UnhealthyThreshold: 5                                                │
│   AutoScalingConfigurationSummary:                                       │
│     AutoScalingConfigurationArn: arn:aws:apprunner:us-east-1:8405414600… │
│     AutoScalingConfigurationName: DefaultConfiguration                   │
│     AutoScalingConfigurationRevision: 1                                  │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────────┬────────────────────────────────────────────────────┤
│ AppRunner::Service │ plantuml-server                                    │
└────────────────────┴────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Service&quot; executed in 4s

" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppRunner::Service from aws                                            │
├──────────────────────────────────────────────────────────────────────────┤
│ name: plantuml-server                                                    │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ServiceName: plantuml-server                                           │
│   ServiceId: f104311171ce443b8b8882cf8ad84630                            │
│   ServiceArn: arn:aws:apprunner:us-east-1:840541460064:service/plantuml… │
│   ServiceUrl: 5fbpjdtpzd.us-east-1.awsapprunner.com                      │
│   CreatedAt: 2022-02-15T03:06:19.000Z                                    │
│   UpdatedAt: 2022-02-15T03:06:19.000Z                                    │
│   Status: CREATE_FAILED                                                  │
│   SourceConfiguration:                                                   │
│     ImageRepository:                                                     │
│       ImageIdentifier: 840541460064.dkr.ecr.us-east-1.amazonaws.com/pla… │
│       ImageConfiguration:                                                │
│         Port: 8080                                                       │
│       ImageRepositoryType: ECR                                           │
│     AutoDeploymentsEnabled: false                                        │
│     AuthenticationConfiguration:                                         │
│       AccessRoleArn: arn:aws:iam::840541460064:role/service-role/AppRun… │
│   InstanceConfiguration:                                                 │
│     Cpu: 1024                                                            │
│     Memory: 2048                                                         │
│   HealthCheckConfiguration:                                              │
│     Protocol: TCP                                                        │
│     Path: /                                                              │
│     Interval: 10                                                         │
│     Timeout: 5                                                           │
│     HealthyThreshold: 1                                                  │
│     UnhealthyThreshold: 5                                                │
│   AutoScalingConfigurationSummary:                                       │
│     AutoScalingConfigurationArn: arn:aws:apprunner:us-east-1:8405414600… │
│     AutoScalingConfigurationName: DefaultConfiguration                   │
│     AutoScalingConfigurationRevision: 1                                  │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├────────────────────┬────────────────────────────────────────────────────┤
│ AppRunner::Service │ plantuml-server                                    │
└────────────────────┴────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Service" executed in 4s

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

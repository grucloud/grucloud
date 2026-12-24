// docs/Providers/AWS/resources/AppConfig/Deployment.md
var frontmatter = {
	"id": "Deployment",
	"title": "Deployment"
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
var contentHtml = `<h1 id="deployment">Deployment</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Deployment</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Deployment&quot;,
    group: &quot;AppConfig&quot;,
    dependencies: ({}) => ({
      configurationProfile: &quot;my-appconfig::profile-freeform&quot;,
      deploymentStrategy: &quot;my-stategy&quot;,
      environment: &quot;my-appconfig::env-dev&quot;,
      hostedConfigurationVersion: &quot;my-appconfig::profile-freeform&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Deployment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">configurationProfile</span>: <span class="hljs-string">"my-appconfig::profile-freeform"</span>,
      <span class="hljs-attr">deploymentStrategy</span>: <span class="hljs-string">"my-stategy"</span>,
      <span class="hljs-attr">environment</span>: <span class="hljs-string">"my-appconfig::env-dev"</span>,
      <span class="hljs-attr">hostedConfigurationVersion</span>: <span class="hljs-string">"my-appconfig::profile-freeform"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/startdeploymentcommandinput.html">StartDeploymentCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">AppConfig Application</a></li>
<li><a href="./ConfigurationProfile.md">AppConfig Configuration Profile</a></li>
<li><a href="./DeploymentStrategy.md">AppConfig Deployment Strategy</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::Deployment
" style="position: relative;">gc l -t AppConfig::Deployment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Deployment from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::env-dev                                              │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   AppliedExtensions: []                                                  │
│   ConfigurationLocationUri: hosted                                       │
│   ConfigurationName: profile-freeform                                    │
│   ConfigurationProfileId: due8kag                                        │
│   ConfigurationVersion: 1                                                │
│   DeploymentDurationInMinutes: 10                                        │
│   DeploymentNumber: 1                                                    │
│   DeploymentStrategyId: 0bqmf26                                          │
│   EnvironmentId: meclcn6                                                 │
│   EventLog:                                                              │
│     -                                                                    │
│       Description: Deployment started                                    │
│       EventType: DEPLOYMENT_STARTED                                      │
│       OccurredAt: 2022-10-15T16:57:47.386Z                               │
│       TriggeredBy: USER                                                  │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 20                                                       │
│   GrowthType: LINEAR                                                     │
│   PercentageComplete: 0                                                  │
│   StartedAt: 2022-10-15T16:57:47.386Z                                    │
│   State: DEPLOYING                                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::env-dev                                          │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│   Latest: true                                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ AppConfig::Deployment │ my-appconfig::env-dev                           │
└───────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AppConfig::Deployment&quot; executed in 6s, 94 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 3/3
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Deployment from aws                                         │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::env-dev                                              │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   AppliedExtensions: []                                                  │
│   ConfigurationLocationUri: hosted                                       │
│   ConfigurationName: profile-freeform                                    │
│   ConfigurationProfileId: due8kag                                        │
│   ConfigurationVersion: 1                                                │
│   DeploymentDurationInMinutes: 10                                        │
│   DeploymentNumber: 1                                                    │
│   DeploymentStrategyId: 0bqmf26                                          │
│   EnvironmentId: meclcn6                                                 │
│   EventLog:                                                              │
│     -                                                                    │
│       Description: Deployment started                                    │
│       EventType: DEPLOYMENT_STARTED                                      │
│       OccurredAt: 2022-10-15T16:57:47.386Z                               │
│       TriggeredBy: USER                                                  │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 20                                                       │
│   GrowthType: LINEAR                                                     │
│   PercentageComplete: 0                                                  │
│   StartedAt: 2022-10-15T16:57:47.386Z                                    │
│   State: DEPLOYING                                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::env-dev                                          │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│   Latest: true                                                           │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────┬─────────────────────────────────────────────────┤
│ AppConfig::Deployment │ my-appconfig::env-dev                           │
└───────────────────────┴─────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AppConfig::Deployment" executed in 6s, 94 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

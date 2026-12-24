// docs/Providers/AWS/resources/AppConfig/DeploymentStrategy.md
var frontmatter = {
	"id": "DeploymentStrategy",
	"title": "Deployment Strategy"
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
var contentHtml = `<h1 id="deployment-strategy">Deployment Strategy</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Deployment Strategy</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DeploymentStrategy&quot;,
    group: &quot;AppConfig&quot;,
    properties: ({}) => ({
      DeploymentDurationInMinutes: 10,
      Description: &quot;Strategy linear 20&quot;,
      FinalBakeTimeInMinutes: 10,
      GrowthFactor: 20,
      GrowthType: &quot;LINEAR&quot;,
      Name: &quot;my-stategy&quot;,
      ReplicateTo: &quot;NONE&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DeploymentStrategy"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">DeploymentDurationInMinutes</span>: <span class="hljs-number">10</span>,
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"Strategy linear 20"</span>,
      <span class="hljs-title class_">FinalBakeTimeInMinutes</span>: <span class="hljs-number">10</span>,
      <span class="hljs-title class_">GrowthFactor</span>: <span class="hljs-number">20</span>,
      <span class="hljs-title class_">GrowthType</span>: <span class="hljs-string">"LINEAR"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"my-stategy"</span>,
      <span class="hljs-title class_">ReplicateTo</span>: <span class="hljs-string">"NONE"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/createdeploymentstrategycommandinput.html">CreateDeploymentStrategyCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Deployment.md">AppConfig Deployment</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::DeploymentStrategy
" style="position: relative;">gc l -t AppConfig::DeploymentStrategy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 4 AppConfig::DeploymentStrategy from aws                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.AllAtOnce                                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 0                                         │
│   Description: Quick                                                     │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 100                                                      │
│   GrowthType: LINEAR                                                     │
│   Id: AppConfig.AllAtOnce                                                │
│   Name: AppConfig.AllAtOnce                                              │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.Canary10Percent20Minutes                                 │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 20                                        │
│   Description: AWS Recommended                                           │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 10                                                       │
│   GrowthType: EXPONENTIAL                                                │
│   Id: AppConfig.Canary10Percent20Minutes                                 │
│   Name: AppConfig.Canary10Percent20Minutes                               │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.Linear50PercentEvery30Seconds                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 1                                         │
│   Description: Test/Demo                                                 │
│   FinalBakeTimeInMinutes: 1                                              │
│   GrowthFactor: 50                                                       │
│   GrowthType: LINEAR                                                     │
│   Id: AppConfig.Linear50PercentEvery30Seconds                            │
│   Name: AppConfig.Linear50PercentEvery30Seconds                          │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-stategy                                                         │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 10                                        │
│   Description: Strategy linear 20                                        │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 20                                                       │
│   GrowthType: LINEAR                                                     │
│   Id: 0bqmf26                                                            │
│   Name: my-stategy                                                       │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│     Name: my-stategy                                                     │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────────┬─────────────────────────────────────────┤
│ AppConfig::DeploymentStrategy │ AppConfig.AllAtOnce                     │
│                               │ AppConfig.Canary10Percent20Minutes      │
│                               │ AppConfig.Linear50PercentEvery30Seconds │
│                               │ my-stategy                              │
└───────────────────────────────┴─────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command &quot;gc l -t AppConfig::DeploymentStrategy&quot; executed in 3s, 101 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────┐
│ 4 AppConfig::DeploymentStrategy from aws                                 │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.AllAtOnce                                                │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 0                                         │
│   Description: Quick                                                     │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 100                                                      │
│   GrowthType: LINEAR                                                     │
│   Id: AppConfig.AllAtOnce                                                │
│   Name: AppConfig.AllAtOnce                                              │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.Canary10Percent20Minutes                                 │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 20                                        │
│   Description: AWS Recommended                                           │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 10                                                       │
│   GrowthType: EXPONENTIAL                                                │
│   Id: AppConfig.Canary10Percent20Minutes                                 │
│   Name: AppConfig.Canary10Percent20Minutes                               │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: AppConfig.Linear50PercentEvery30Seconds                            │
│ managedByUs: NO                                                          │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 1                                         │
│   Description: Test/Demo                                                 │
│   FinalBakeTimeInMinutes: 1                                              │
│   GrowthFactor: 50                                                       │
│   GrowthType: LINEAR                                                     │
│   Id: AppConfig.Linear50PercentEvery30Seconds                            │
│   Name: AppConfig.Linear50PercentEvery30Seconds                          │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│                                                                          │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-stategy                                                         │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   DeploymentDurationInMinutes: 10                                        │
│   Description: Strategy linear 20                                        │
│   FinalBakeTimeInMinutes: 10                                             │
│   GrowthFactor: 20                                                       │
│   GrowthType: LINEAR                                                     │
│   Id: 0bqmf26                                                            │
│   Name: my-stategy                                                       │
│   ReplicateTo: NONE                                                      │
│   Tags:                                                                  │
│     Name: my-stategy                                                     │
│     gc-created-by-provider: aws                                          │
│     gc-managed-by: grucloud                                              │
│     gc-project-name: appconfig-simple                                    │
│     gc-stage: dev                                                        │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────┐
│ aws                                                                     │
├───────────────────────────────┬─────────────────────────────────────────┤
│ AppConfig::DeploymentStrategy │ AppConfig.AllAtOnce                     │
│                               │ AppConfig.Canary10Percent20Minutes      │
│                               │ AppConfig.Linear50PercentEvery30Seconds │
│                               │ my-stategy                              │
└───────────────────────────────┴─────────────────────────────────────────┘
4 resources, 1 type, 1 provider
Command "gc l -t AppConfig::DeploymentStrategy" executed in 3s, 101 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/AppConfig/Environment.md
var frontmatter = {
	"id": "Environment",
	"title": "Environment"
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
var contentHtml = `<h1 id="environment">Environment</h1>
<p>Manages an <a href="https://console.aws.amazon.com/systems-manager/appconfig">AppConfig Environment</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Environment&quot;,
    group: &quot;AppConfig&quot;,
    properties: ({}) => ({
      Description: &quot;dev&quot;,
      Name: &quot;env-dev&quot;,
    }),
    dependencies: ({}) => ({
      application: &quot;my-appconfig&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Environment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">Description</span>: <span class="hljs-string">"dev"</span>,
      <span class="hljs-title class_">Name</span>: <span class="hljs-string">"env-dev"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">application</span>: <span class="hljs-string">"my-appconfig"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-appconfig/interfaces/createenvironmentcommandinput.html">CreateEnvironmentCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Application.md">AppConfig Application</a></li>
<li><a href="../CloudWatch/MetricAlarm.md">CloudWatch Metric Alarm</a></li>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ExtensionAssociation.md">AppConfig Extension Association</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/AppConfig/appconfig-simple">appconfig simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t AppConfig::Environment
" style="position: relative;">gc l -t AppConfig::Environment
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Environment from aws                                        │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::env-dev                                              │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Description: dev                                                       │
│   Id: meclcn6                                                            │
│   Monitors: []                                                           │
│   Name: env-dev                                                          │
│   State: Deploying                                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::env-dev                                          │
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
├────────────────────────┬────────────────────────────────────────────────┤
│ AppConfig::Environment │ my-appconfig::env-dev                          │
└────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t AppConfig::Environment&quot; executed in 4s, 103 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 2/2
┌──────────────────────────────────────────────────────────────────────────┐
│ 1 AppConfig::Environment from aws                                        │
├──────────────────────────────────────────────────────────────────────────┤
│ name: my-appconfig::env-dev                                              │
│ managedByUs: Yes                                                         │
│ live:                                                                    │
│   ApplicationId: sy4ot8r                                                 │
│   Description: dev                                                       │
│   Id: meclcn6                                                            │
│   Monitors: []                                                           │
│   Name: env-dev                                                          │
│   State: Deploying                                                       │
│   Tags:                                                                  │
│     Name: my-appconfig::env-dev                                          │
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
├────────────────────────┬────────────────────────────────────────────────┤
│ AppConfig::Environment │ my-appconfig::env-dev                          │
└────────────────────────┴────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t AppConfig::Environment" executed in 4s, 103 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

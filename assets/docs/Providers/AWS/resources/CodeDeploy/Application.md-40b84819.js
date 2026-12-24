// docs/Providers/AWS/resources/CodeDeploy/Application.md
var frontmatter = {
	"id": "Application",
	"title": "Application"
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="application">Application</h1>
<p>Manages an <a href="https://console.aws.amazon.com/codesuite/codedeploy/applications">AWS CodeDeploy Application</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Application&quot;,
    group: &quot;CodeDeploy&quot;,
    properties: ({}) => ({
      applicationName: &quot;AppECS-cluster-api&quot;,
      computePlatform: &quot;ECS&quot;,
      tags: [],
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Application"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CodeDeploy"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">applicationName</span>: <span class="hljs-string">"AppECS-cluster-api"</span>,
      <span class="hljs-attr">computePlatform</span>: <span class="hljs-string">"ECS"</span>,
      <span class="hljs-attr">tags</span>: [],
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../IAM/Role.md">IAM Role</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./DeploymentGroup">Deployment Group</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-codedeploy/interfaces/createapplicationcommandinput.html">CreateApplicationlicationCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodeDeploy/codedeploy-ecs">codedeploy-ecs</a></li>
</ul>
<h2 id="list">List</h2>
<p>The CodeDeploy applications can be filtered with the <em>Application</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CodeDeploy::Application
" style="position: relative;">gc l -t CodeDeploy::Application
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeDeploy::Application from aws                                                   │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: AppECS-cluster-api                                                             │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationId: 66787a08-1eb6-4366-884e-ef3426fa4272                                │
│   applicationName: AppECS-cluster-api                                                │
│   computePlatform: ECS                                                               │
│   createTime: 2022-07-08T08:21:44.606Z                                               │
│   linkedToGitHub: false                                                              │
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
│       Value: AppECS-cluster-api                                                      │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────────┬───────────────────────────────────────────────────────────┤
│ CodeDeploy::Application │ AppECS-cluster-api                                        │
└─────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CodeDeploy::Application&quot; executed in 6s, 127 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeDeploy::Application from aws                                                   │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: AppECS-cluster-api                                                             │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationId: 66787a08-1eb6-4366-884e-ef3426fa4272                                │
│   applicationName: AppECS-cluster-api                                                │
│   computePlatform: ECS                                                               │
│   createTime: 2022-07-08T08:21:44.606Z                                               │
│   linkedToGitHub: false                                                              │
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
│       Value: AppECS-cluster-api                                                      │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├─────────────────────────┬───────────────────────────────────────────────────────────┤
│ CodeDeploy::Application │ AppECS-cluster-api                                        │
└─────────────────────────┴───────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CodeDeploy::Application" executed in 6s, 127 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

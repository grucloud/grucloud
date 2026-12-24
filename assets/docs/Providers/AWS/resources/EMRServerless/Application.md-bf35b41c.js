// docs/Providers/AWS/resources/EMRServerless/Application.md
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
var contentHtml = `<h1 id="application">Application</h1>
<p>Manages a <a href="https://console.aws.amazon.com/emr/home#/serverless">EMR Serverless Application</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Application&quot;,
    group: &quot;EMRServerless&quot;,
    properties: ({}) => ({
      name: &quot;My_First_Application&quot;,
      releaseLabel: &quot;emr-6.8.0&quot;,
      type: &quot;Spark&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Application"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"EMRServerless"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">name</span>: <span class="hljs-string">"My_First_Application"</span>,
      <span class="hljs-attr">releaseLabel</span>: <span class="hljs-string">"emr-6.8.0"</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">"Spark"</span>,
    }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-emr-serverless/interfaces/createapplicationcommandinput.html">CreateApplicationCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../EC2/SecurityGroup.md">EC2 Security Group</a></li>
<li><a href="../EC2/Subnet.md">EC2 Subnet</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/EMRServerless/emr-serverless-simple">emr serverless simple</a></li>
</ul>
<h2 id="list">List</h2>
<pre><code class="language-sh hljs" data-code="gc l -t EMRServerless::Application
" style="position: relative;">gc l -t EMRServerless::Application
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EMRServerless::Application from aws                                                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: My_First_Application                                                           │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationId: 00f52d4saht0ld09                                                    │
│   arn: arn:aws:emr-serverless:us-east-1:840541460064:/applications/00f52d4saht0ld09  │
│   autoStartConfiguration:                                                            │
│     enabled: true                                                                    │
│   autoStopConfiguration:                                                             │
│     enabled: true                                                                    │
│     idleTimeoutMinutes: 15                                                           │
│   createdAt: 2022-10-25T13:56:32.406Z                                                │
│   initialCapacity:                                                                   │
│     Driver:                                                                          │
│       workerConfiguration:                                                           │
│         cpu: 4 vCPU                                                                  │
│         disk: 20 GB                                                                  │
│         memory: 16 GB                                                                │
│       workerCount: 1                                                                 │
│     Executor:                                                                        │
│       workerConfiguration:                                                           │
│         cpu: 4 vCPU                                                                  │
│         disk: 20 GB                                                                  │
│         memory: 16 GB                                                                │
│       workerCount: 2                                                                 │
│   maximumCapacity:                                                                   │
│     cpu: 400 vCPU                                                                    │
│     disk: 20000 GB                                                                   │
│     memory: 3000 GB                                                                  │
│   name: My_First_Application                                                         │
│   releaseLabel: emr-6.8.0                                                            │
│   state: CREATED                                                                     │
│   stateDetails: Application created by user.                                         │
│   tags:                                                                              │
│     gc-managed-by: grucloud                                                          │
│     gc-project-name: emr-serverless-simple                                           │
│     gc-stage: dev                                                                    │
│     gc-created-by-provider: aws                                                      │
│     Name: My_First_Application                                                       │
│   type: Spark                                                                        │
│   updatedAt: 2022-10-25T13:56:32.406Z                                                │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├────────────────────────────┬────────────────────────────────────────────────────────┤
│ EMRServerless::Application │ My_First_Application                                   │
└────────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t EMRServerless::Application&quot; executed in 3s, 98 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ 1 EMRServerless::Application from aws                                                │
├──────────────────────────────────────────────────────────────────────────────────────┤
│ name: My_First_Application                                                           │
│ managedByUs: Yes                                                                     │
│ live:                                                                                │
│   applicationId: 00f52d4saht0ld09                                                    │
│   arn: arn:aws:emr-serverless:us-east-1:840541460064:/applications/00f52d4saht0ld09  │
│   autoStartConfiguration:                                                            │
│     enabled: true                                                                    │
│   autoStopConfiguration:                                                             │
│     enabled: true                                                                    │
│     idleTimeoutMinutes: 15                                                           │
│   createdAt: 2022-10-25T13:56:32.406Z                                                │
│   initialCapacity:                                                                   │
│     Driver:                                                                          │
│       workerConfiguration:                                                           │
│         cpu: 4 vCPU                                                                  │
│         disk: 20 GB                                                                  │
│         memory: 16 GB                                                                │
│       workerCount: 1                                                                 │
│     Executor:                                                                        │
│       workerConfiguration:                                                           │
│         cpu: 4 vCPU                                                                  │
│         disk: 20 GB                                                                  │
│         memory: 16 GB                                                                │
│       workerCount: 2                                                                 │
│   maximumCapacity:                                                                   │
│     cpu: 400 vCPU                                                                    │
│     disk: 20000 GB                                                                   │
│     memory: 3000 GB                                                                  │
│   name: My_First_Application                                                         │
│   releaseLabel: emr-6.8.0                                                            │
│   state: CREATED                                                                     │
│   stateDetails: Application created by user.                                         │
│   tags:                                                                              │
│     gc-managed-by: grucloud                                                          │
│     gc-project-name: emr-serverless-simple                                           │
│     gc-stage: dev                                                                    │
│     gc-created-by-provider: aws                                                      │
│     Name: My_First_Application                                                       │
│   type: Spark                                                                        │
│   updatedAt: 2022-10-25T13:56:32.406Z                                                │
│                                                                                      │
└──────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                 │
├────────────────────────────┬────────────────────────────────────────────────────────┤
│ EMRServerless::Application │ My_First_Application                                   │
└────────────────────────────┴────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t EMRServerless::Application" executed in 3s, 98 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

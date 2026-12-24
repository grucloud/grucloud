// docs/Providers/AWS/resources/AppRunner/Connection.md
var frontmatter = {
	"id": "Connection",
	"title": "Connection"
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
		"value": "Used By",
		"id": "used-by",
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
var contentHtml = `<h1 id="connection">Connection</h1>
<p>Provides an AppRunner Connection.</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-app-runner-service-from-a-docker-image">Create a AppRunner service from a docker image</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Connection&quot;,
    group: &quot;AppRunner&quot;,
    properties: ({}) => ({
      ConnectionName: &quot;github&quot;,
      ProviderType: &quot;GITHUB&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Connection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"AppRunner"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionName</span>: <span class="hljs-string">"github"</span>,
      <span class="hljs-title class_">ProviderType</span>: <span class="hljs-string">"GITHUB"</span>,
    }),
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/AppRunner/apprunner-github/resources.js">apprunner-github</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-apprunner/interfaces/createconnectioncommandinput.html">CreateConnectionCommandInput</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Service.md">AppRunner Service</a></li>
</ul>
<h2 id="list">List</h2>
<p>The list of AppRunner services can be displayed and filtered with the type <strong>Connection</strong>:</p>
<pre><code class="language-sh hljs" data-code="gc list -t AppRunner::Connection
" style="position: relative;">gc list -t AppRunner::Connection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 AppRunner::Connection from aws                              │
├───────────────────────────────────────────────────────────────┤
│ name: github                                                  │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   ConnectionName: github                                      │
│   ConnectionArn: arn:aws:apprunner:us-east-1:840541460064:co… │
│   ProviderType: GITHUB                                        │
│   Status: AVAILABLE                                           │
│   CreatedAt: 2022-02-16T14:36:50.000Z                         │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├───────────────────────┬──────────────────────────────────────┤
│ AppRunner::Connection │ github                               │
└───────────────────────┴──────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t Connection&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws
  ✓ Initialising
  ✓ Listing 1/1
┌───────────────────────────────────────────────────────────────┐
│ 1 AppRunner::Connection from aws                              │
├───────────────────────────────────────────────────────────────┤
│ name: github                                                  │
│ managedByUs: Yes                                              │
│ live:                                                         │
│   ConnectionName: github                                      │
│   ConnectionArn: arn:aws:apprunner:us-east-1:840541460064:co… │
│   ProviderType: GITHUB                                        │
│   Status: AVAILABLE                                           │
│   CreatedAt: 2022-02-16T14:36:50.000Z                         │
│                                                               │
└───────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────┐
│ aws                                                          │
├───────────────────────┬──────────────────────────────────────┤
│ AppRunner::Connection │ github                               │
└───────────────────────┴──────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t Connection" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

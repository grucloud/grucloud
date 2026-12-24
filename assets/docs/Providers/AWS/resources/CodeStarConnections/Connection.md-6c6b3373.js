// docs/Providers/AWS/resources/CodeStarConnections/Connection.md
var frontmatter = {
	"id": "Connection",
	"title": "Connection"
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
var contentHtml = `<h1 id="connection">Connection</h1>
<p>Manages an <a href="https://docs.aws.amazon.com/codestar-connections/latest/APIReference/Welcome.html">AWS CodeStarConnections Connection</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Connection&quot;,
    group: &quot;CodeStarConnections&quot;,
    properties: ({}) => ({
      ConnectionName: &quot;myconn&quot;,
      ProviderType: &quot;GitHub&quot;,
    }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Connection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"CodeStarConnections"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-title class_">ConnectionName</span>: <span class="hljs-string">"myconn"</span>,
      <span class="hljs-title class_">ProviderType</span>: <span class="hljs-string">"GitHub"</span>,
    }),
  },
];
</code></pre>
<h2 id="dependencies">Dependencies</h2>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../CodePipeline/Pipeline.md">CodePipeline Pipeline</a></li>
</ul>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-codestar-connections/interfaces/createconnectioncommandinput.html">CreateConnectionCommandInput</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CodePipeline/code-pipeline-simple">codepipeline-simple</a></li>
</ul>
<h2 id="list">List</h2>
<p>The connections can be filtered with the <em>CodeStarConnections::Connection</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t CodeStarConnections::Connection
" style="position: relative;">gc l -t CodeStarConnections::Connection
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeStarConnections::Connection from aws                                              │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: myconn                                                                            │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   ConnectionArn: arn:aws:codestar-connections:us-east-1:840541460064:connection/6ba9de… │
│   ConnectionName: myconn                                                                │
│   ConnectionStatus: AVAILABLE                                                           │
│   OwnerAccountId: 840541460064                                                          │
│   ProviderType: GitHub                                                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├─────────────────────────────────┬──────────────────────────────────────────────────────┤
│ CodeStarConnections::Connection │ myconn                                               │
└─────────────────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t CodeStarConnections::Connection&quot; executed in 4s, 117 MB
" style="position: relative;">Listing resources on 1 provider: aws
✓ aws us-east-1
  ✓ Initialising
  ✓ Listing 1/1
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│ 1 CodeStarConnections::Connection from aws                                              │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│ name: myconn                                                                            │
│ managedByUs: Yes                                                                        │
│ live:                                                                                   │
│   ConnectionArn: arn:aws:codestar-connections:us-east-1:840541460064:connection/6ba9de… │
│   ConnectionName: myconn                                                                │
│   ConnectionStatus: AVAILABLE                                                           │
│   OwnerAccountId: 840541460064                                                          │
│   ProviderType: GitHub                                                                  │
│                                                                                         │
└─────────────────────────────────────────────────────────────────────────────────────────┘


List Summary:
Provider: aws
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                                    │
├─────────────────────────────────┬──────────────────────────────────────────────────────┤
│ CodeStarConnections::Connection │ myconn                                               │
└─────────────────────────────────┴──────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t CodeStarConnections::Connection" executed in 4s, 117 MB
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/APIGateway/Authorizer.md
var frontmatter = {
	"id": "Authorizer",
	"title": "Authorizer"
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
var contentHtml = `<h1 id="authorizer">Authorizer</h1>
<p>Manages an <a href="https://console.aws.amazon.com/apigateway/main/apis">API Gateway Authorizer</a>.</p>
<h2 id="sample-code">Sample code</h2>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Authorizer&quot;,
    group: &quot;APIGateway&quot;,
    dependencies: () => ({
      restApi: &quot;PetStore&quot;,
    }),
    properties: ({}) => ({ name: &quot;my-authorizer-stage-dev&quot; }),
  },
];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Authorizer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"APIGateway"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">restApi</span>: <span class="hljs-string">"PetStore"</span>,
    }),
    <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">name</span>: <span class="hljs-string">"my-authorizer-stage-dev"</span> }),
  },
];
</code></pre>
<h2 id="properties">Properties</h2>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-api-gateway/interfaces/createauthorizercommandinput.html">CreateAuthorizerCommandInput</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./RestApi.md">RestAPI</a></li>
</ul>
<h2 id="full-examples">Full Examples</h2>
<h2 id="list">List</h2>
<p>The authorizers can be filtered with the <em>Authorizer</em> type:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Authorizer
" style="position: relative;">gc l -t Authorizer
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Network/NetworkSecurityPerimeter.md
var frontmatter = {
	"id": "NetworkSecurityPerimeter",
	"title": "NetworkSecurityPerimeter"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Put Network Security Perimeter",
			"id": "put-network-security-perimeter",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Misc",
		"id": "misc",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="network-security-perimeter">NetworkSecurityPerimeter</h1>
<p>Provides a <strong>NetworkSecurityPerimeter</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-network-security-perimeter">Put Network Security Perimeter</h3>
<pre><code class="language-js hljs" data-code="provider.Network.makeNetworkSecurityPerimeter({
  name: &quot;myNetworkSecurityPerimeter&quot;,
  properties: () => ({
    properties: {
      displayName: &quot;TestNetworkSecurityPerimeter&quot;,
      description: &quot;Description of TestNetworkSecurityPerimeter&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    adminRule: resources.Network.AdminRule[&quot;myAdminRule&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">Network</span>.<span class="hljs-title function_">makeNetworkSecurityPerimeter</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myNetworkSecurityPerimeter"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">displayName</span>: <span class="hljs-string">"TestNetworkSecurityPerimeter"</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">"Description of TestNetworkSecurityPerimeter"</span>,
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">adminRule</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">AdminRule</span>[<span class="hljs-string">"myAdminRule"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Network/AdminRule.md">AdminRule</a></li>
</ul>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-03-01-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/preview/2021-03-01-preview/networkSecurityPerimeter.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

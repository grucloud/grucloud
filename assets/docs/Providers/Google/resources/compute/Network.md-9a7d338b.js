// docs/Providers/Google/resources/compute/Network.md
var frontmatter = {
	"id": "Network",
	"title": "Network"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="network">Network</h1>
<p>Manages a <a href="https://cloud.google.com/vpc/docs/vpc">Virtual Private Clould Network</a></p>
<pre><code class="language-js hljs" data-code="provider.compute.makeNetwork({ name: &quot;network&quot; });
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeNetwork</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">"network"</span> });
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/networks/insert">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VmInstance.md">Vm Instance</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

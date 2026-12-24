// docs/Providers/Google/resources/compute/Address.md
var frontmatter = {
	"id": "Address",
	"title": "Address"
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
var contentHtml = `<h1 id="address">Address</h1>
<p>Provides a public Ip address:</p>
<pre><code class="language-js hljs" data-code="const ip = provider.compute.makeAddress({ name: &quot;ip-webserver&quot; });
" style="position: relative;"><span class="hljs-keyword">const</span> ip = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeAddress</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">"ip-webserver"</span> });
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm/">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/addresses/insert#request-body">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VmInstance.md">Vm Instance</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

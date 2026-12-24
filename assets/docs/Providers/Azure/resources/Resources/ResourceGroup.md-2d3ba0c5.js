// docs/Providers/Azure/resources/Resources/ResourceGroup.md
var frontmatter = {
	"id": "ResourceGroup",
	"title": "Resource Group"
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
var contentHtml = `<h1 id="resource-group">Resource Group</h1>
<p>A container for other resources:</p>
<pre><code class="language-js hljs" data-code="const resourceGroup = provider.makeResourceGroup({
  name: \`resource-group\`,
});
" style="position: relative;"><span class="hljs-keyword">const</span> resourceGroup = provider.<span class="hljs-title function_">makeResourceGroup</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`resource-group\`</span>,
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/azure/Compute/vm/resources.js">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.microsoft.com/en-us/rest/api/apimanagement/2019-12-01/apimanagementservice/createorupdate#request-body">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../Network/VirtualNetwork.md">VirtualNetwork</a></li>
<li><a href="../Network/SecurityGroup.md">SecurityGroup</a></li>
<li><a href="../Network/NetworkInterface.md">NetworkInterface</a></li>
<li><a href="../Network/PublicIPAddress.md">PublicIpAddress</a></li>
<li><a href="../Compute/VirtualMachine.md">VirtualMachine</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

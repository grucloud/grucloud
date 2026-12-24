// docs/Providers/Google/resources/compute/SubNetwork.md
var frontmatter = {
	"id": "SubNetwork",
	"title": "SubNetwork"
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
		"value": "Dependencies",
		"id": "dependencies",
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
var contentHtml = `<h1 id="sub-network">SubNetwork</h1>
<p>Manages a <a href="https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks">SubNetwork</a></p>
<pre><code class="language-js hljs" data-code="provider.ec2.makeSubnetwork({
  name: &quot;subnetwork-dev&quot;,
  dependencies: { network: &quot;vnet&quot; },
  properties: () => ({
    ipCidrRange: &quot;10.164.0.0/20&quot;,
  }),
});
" style="position: relative;">provider.<span class="hljs-property">ec2</span>.<span class="hljs-title function_">makeSubnetwork</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"subnetwork-dev"</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">network</span>: <span class="hljs-string">"vnet"</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">ipCidrRange</span>: <span class="hljs-string">"10.164.0.0/20"</span>,
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks/insert">all properties</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Network.md">Network</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VmInstance.md">VmInstance</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

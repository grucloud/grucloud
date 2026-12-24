// docs/Providers/Google/resources/iam/ServiceAccount.md
var frontmatter = {
	"id": "ServiceAccount",
	"title": "Service Account"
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
var contentHtml = `<h1 id="service-account">Service Account</h1>
<p>Provides a <a href="https://cloud.google.com/compute/docs/access/service-accounts">Service Account</a>:</p>
<pre><code class="language-js hljs" data-code="const sa = provider.iam.makeServiceAccount({
  name: &quot;sa&quot;,
  properties: () => ({
    accountId: &quot;sa-dev&quot;,
    displayName: &quot;SA dev&quot;,
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> sa = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeServiceAccount</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"sa"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">accountId</span>: <span class="hljs-string">"sa-dev"</span>,
    <span class="hljs-attr">displayName</span>: <span class="hljs-string">"SA dev"</span>,
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/iam/docs/reference/rest/v1/projects.serviceAccounts/create">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="../compute/VmInstance.md">Vm Instance</a></li>
<li><a href="./Member.md">IamMember</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

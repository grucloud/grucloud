// docs/Providers/Google/resources/iam/Member.md
var frontmatter = {
	"id": "Member",
	"title": "Member"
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
var contentHtml = `<h1 id="member">Member</h1>
<p>Provides a IAM Member for a project.</p>
<pre><code class="language-js hljs" data-code="const serviceAccount = provider.iam.makeServiceAccount({
  name: &quot;sa&quot;,
  propertie: () => ({
    accountId: &quot;sa-dev&quot;,
    displayName: &quot;SA dev&quot;,
  }),
});

const iamMember = provider.makeProjectIamMember({
  name: &quot;iam-member&quot;,
  dependencies: () => ({ serviceAccount: &quot;sa&quot; }),
  properties: () => ({
    roles: [&quot;roles/storage.objectViewer&quot;, &quot;roles/logging.logWriter&quot;],
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> serviceAccount = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeServiceAccount</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"sa"</span>,
  <span class="hljs-attr">propertie</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">accountId</span>: <span class="hljs-string">"sa-dev"</span>,
    <span class="hljs-attr">displayName</span>: <span class="hljs-string">"SA dev"</span>,
  }),
});

<span class="hljs-keyword">const</span> iamMember = provider.<span class="hljs-title function_">makeProjectIamMember</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"iam-member"</span>,
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">serviceAccount</span>: <span class="hljs-string">"sa"</span> }),
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">roles</span>: [<span class="hljs-string">"roles/storage.objectViewer"</span>, <span class="hljs-string">"roles/logging.logWriter"</span>],
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/iam">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/addresses/insert#request-body">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./ServiceAccount.md">ServiceAccount</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

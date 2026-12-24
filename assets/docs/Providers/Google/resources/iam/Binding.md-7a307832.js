// docs/Providers/Google/resources/iam/Binding.md
var frontmatter = {
	"id": "Binding",
	"title": "Binding"
};
var toc = { "children": [{
	"value": "Examples",
	"id": "examples",
	"level": 2,
	"children": [
		{
			"value": "Bind a user to a role",
			"id": "bind-a-user-to-a-role",
			"level": 3,
			"children": []
		},
		{
			"value": "Bind a service account to a role",
			"id": "bind-a-service-account-to-a-role",
			"level": 3,
			"children": []
		},
		{
			"value": "Example Code",
			"id": "example-code",
			"level": 3,
			"children": []
		},
		{
			"value": "Used By",
			"id": "used-by",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="binding">Binding</h1>
<p>Provides a IAM Binding for a project.</p>
<h2 id="examples">Examples</h2>
<h3 id="bind-a-user-to-a-role">Bind a user to a role</h3>
<pre><code class="language-js hljs" data-code="const iamBinding = provider.iam.makeBinding({
  name: &quot;roles/editor&quot;,
  properties: () => ({
    members: [&quot;user:jane@example.com&quot;],
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> iamBinding = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeBinding</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"roles/editor"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">members</span>: [<span class="hljs-string">"user:jane@example.com"</span>],
  }),
});
</code></pre>
<h3 id="bind-a-service-account-to-a-role">Bind a service account to a role</h3>
<pre><code class="language-js hljs" data-code="const serviceAccount = provider.iam.makeServiceAccount({
  name: &quot;sa&quot;,
  properties: () => ({
    accountId: &quot;sa&quot;,
  }),
});

const iamBinding = provider.iam.makeBinding({
  name: &quot;roles/editor&quot;,
  dependencies: () => ({ serviceAccounts: [&quot;sa&quot;] }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> serviceAccount = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeServiceAccount</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"sa"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">accountId</span>: <span class="hljs-string">"sa"</span>,
  }),
});

<span class="hljs-keyword">const</span> iamBinding = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makeBinding</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"roles/editor"</span>,
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">serviceAccounts</span>: [<span class="hljs-string">"sa"</span>] }),
});
</code></pre>
<h3 id="example-code">Example Code</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/iam/iam-binding">basic example</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./ServiceAccount.md">ServiceAccount</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

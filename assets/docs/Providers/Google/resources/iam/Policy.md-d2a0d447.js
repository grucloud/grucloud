// docs/Providers/Google/resources/iam/Policy.md
var frontmatter = {
	"id": "Policy",
	"title": "Policy"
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
var contentHtml = `<h1 id="policy">Policy</h1>
<p>Provides a IAM Policy for a project.</p>
<pre><code class="language-js hljs" data-code="const iamPolicy = provider.iam.makePolicy({
  name: &quot;iam-policy&quot;,
  properties: () => ({
    policy: {
      bindings: [
        {
          role: &quot;roles/editor&quot;,
          members: [&quot;user:jane@example.com&quot;],
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> iamPolicy = provider.<span class="hljs-property">iam</span>.<span class="hljs-title function_">makePolicy</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"iam-policy"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">policy</span>: {
      <span class="hljs-attr">bindings</span>: [
        {
          <span class="hljs-attr">role</span>: <span class="hljs-string">"roles/editor"</span>,
          <span class="hljs-attr">members</span>: [<span class="hljs-string">"user:jane@example.com"</span>],
        },
      ],
    },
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

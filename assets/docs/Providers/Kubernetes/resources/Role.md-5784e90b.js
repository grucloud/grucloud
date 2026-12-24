// docs/Providers/Kubernetes/resources/Role.md
var frontmatter = {
	"id": "Role",
	"title": "Role"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Role",
			"id": "create-a-role",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
		"level": 2,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 2,
		"children": []
	},
	{
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="role">Role</h1>
<p>Provides a <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/">Kubernetes Role</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-role">Create a Role</h3>
<pre><code class="language-js hljs" data-code="provider.makeRole({
  properties: () => ({
    metadata: {
      name: &quot;aws-load-balancer-controller-leader-election-role&quot;,
      namespace: &quot;kube-system&quot;,
      labels: {
        &quot;app.kubernetes.io/name&quot;: &quot;aws-load-balancer-controller&quot;,
      },
    },
    rules: [
      {
        apiGroups: [&quot;&quot;],
        resources: [&quot;configmaps&quot;],
        verbs: [&quot;create&quot;],
      },
      {
        apiGroups: [&quot;&quot;],
        resourceNames: [&quot;aws-load-balancer-controller-leader&quot;],
        resources: [&quot;configmaps&quot;],
        verbs: [&quot;get&quot;, &quot;update&quot;, &quot;patch&quot;],
      },
    ],
  }),
});
" style="position: relative;">provider.<span class="hljs-title function_">makeRole</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller-leader-election-role"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"kube-system"</span>,
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-string">"app.kubernetes.io/name"</span>: <span class="hljs-string">"aws-load-balancer-controller"</span>,
      },
    },
    <span class="hljs-attr">rules</span>: [
      {
        <span class="hljs-attr">apiGroups</span>: [<span class="hljs-string">""</span>],
        <span class="hljs-attr">resources</span>: [<span class="hljs-string">"configmaps"</span>],
        <span class="hljs-attr">verbs</span>: [<span class="hljs-string">"create"</span>],
      },
      {
        <span class="hljs-attr">apiGroups</span>: [<span class="hljs-string">""</span>],
        <span class="hljs-attr">resourceNames</span>: [<span class="hljs-string">"aws-load-balancer-controller-leader"</span>],
        <span class="hljs-attr">resources</span>: [<span class="hljs-string">"configmaps"</span>],
        <span class="hljs-attr">verbs</span>: [<span class="hljs-string">"get"</span>, <span class="hljs-string">"update"</span>, <span class="hljs-string">"patch"</span>],
      },
    ],
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/aws-load-balancer/resources.js#L373">Role for the aws load balancer</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./RoleBinding">RoleBinding</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>Role</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types Role
" style="position: relative;">gc list --types Role
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Role
" style="position: relative;">gc l -t Role
</code></pre>
<pre><code class="language-sh hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

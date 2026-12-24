// docs/Providers/Kubernetes/resources/ClusterRole.md
var frontmatter = {
	"id": "ClusterRole",
	"title": "Cluster Role"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Cluster Role",
			"id": "create-a-cluster-role",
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
var contentHtml = `<h1 id="cluster-role">Cluster Role</h1>
<p>Provides a <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/">Kubernetes Cluster Role</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-cluster-role">Create a Cluster Role</h3>
<pre><code class="language-js hljs" data-code="const clusterRole = provider.makeClusterRole({
  properties: () => ({
    metadata: {
      name: &quot;aws-load-balancer-controller-role&quot;,
      labels: {
        &quot;app.kubernetes.io/name&quot;: &quot;alb-ingress-controller&quot;,
      },
    },
    rules: [
      {
        apiGroups: [&quot;&quot;, &quot;extensions&quot;],
        resources: [
          &quot;configmaps&quot;,
          &quot;endpoints&quot;,
          &quot;events&quot;,
          &quot;ingresses&quot;,
          &quot;ingresses/status&quot;,
          &quot;services&quot;,
          &quot;pods/status&quot;,
        ],
        verbs: [&quot;create&quot;, &quot;get&quot;, &quot;list&quot;, &quot;update&quot;, &quot;watch&quot;, &quot;patch&quot;],
      },
      {
        apiGroups: [&quot;&quot;, &quot;extensions&quot;],
        resources: [&quot;nodes&quot;, &quot;pods&quot;, &quot;secrets&quot;, &quot;services&quot;, &quot;namespaces&quot;],
        verbs: [&quot;get&quot;, &quot;list&quot;, &quot;watch&quot;],
      },
    ],
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> clusterRole = provider.<span class="hljs-title function_">makeClusterRole</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller-role"</span>,
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-string">"app.kubernetes.io/name"</span>: <span class="hljs-string">"alb-ingress-controller"</span>,
      },
    },
    <span class="hljs-attr">rules</span>: [
      {
        <span class="hljs-attr">apiGroups</span>: [<span class="hljs-string">""</span>, <span class="hljs-string">"extensions"</span>],
        <span class="hljs-attr">resources</span>: [
          <span class="hljs-string">"configmaps"</span>,
          <span class="hljs-string">"endpoints"</span>,
          <span class="hljs-string">"events"</span>,
          <span class="hljs-string">"ingresses"</span>,
          <span class="hljs-string">"ingresses/status"</span>,
          <span class="hljs-string">"services"</span>,
          <span class="hljs-string">"pods/status"</span>,
        ],
        <span class="hljs-attr">verbs</span>: [<span class="hljs-string">"create"</span>, <span class="hljs-string">"get"</span>, <span class="hljs-string">"list"</span>, <span class="hljs-string">"update"</span>, <span class="hljs-string">"watch"</span>, <span class="hljs-string">"patch"</span>],
      },
      {
        <span class="hljs-attr">apiGroups</span>: [<span class="hljs-string">""</span>, <span class="hljs-string">"extensions"</span>],
        <span class="hljs-attr">resources</span>: [<span class="hljs-string">"nodes"</span>, <span class="hljs-string">"pods"</span>, <span class="hljs-string">"secrets"</span>, <span class="hljs-string">"services"</span>, <span class="hljs-string">"namespaces"</span>],
        <span class="hljs-attr">verbs</span>: [<span class="hljs-string">"get"</span>, <span class="hljs-string">"list"</span>, <span class="hljs-string">"watch"</span>],
      },
    ],
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/aws-load-balancer/resources.js#L373">Cluster Role for the aws load balancer</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ClusterRoleBinding">ClusterRoleBinding</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>ClusterRole</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types ClusterRole
" style="position: relative;">gc list --types ClusterRole
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ClusterRole
" style="position: relative;">gc l -t ClusterRole
</code></pre>
<pre><code class="language-sh hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

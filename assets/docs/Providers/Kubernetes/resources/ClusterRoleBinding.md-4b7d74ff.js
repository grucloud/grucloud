// docs/Providers/Kubernetes/resources/ClusterRoleBinding.md
var frontmatter = {
	"id": "ClusterRoleBinding",
	"title": "Cluster Role Binding"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a Cluster Role Binding",
			"id": "create-a-cluster-role-binding",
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
var contentHtml = `<h1 id="cluster-role-binding">Cluster Role Binding</h1>
<p>Provides a <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/">Kubernetes Cluster Role Binding</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-cluster-role-binding">Create a Cluster Role Binding</h3>
<pre><code class="language-js hljs" data-code="const clusterRoleBinding = provider.makeClusterRoleBinding({
  properties: () => ({
    metadata: {
      name: &quot;aws-load-balancer-controller-rolebinding&quot;,
      labels: {
        &quot;app.kubernetes.io/name&quot;: &quot;aws-load-balancer-controller&quot;,
      },
    },
    roleRef: {
      apiGroup: &quot;rbac.authorization.k8s.io&quot;,
      kind: &quot;ClusterRole&quot;,
      name: &quot;aws-load-balancer-controller-role&quot;,
    },
    subjects: [
      {
        kind: &quot;ServiceAccount&quot;,
        name: &quot;aws-load-balancer-controller&quot;,
        namespace: &quot;kube-system&quot;,
      },
    ],
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> clusterRoleBinding = provider.<span class="hljs-title function_">makeClusterRoleBinding</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller-rolebinding"</span>,
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-string">"app.kubernetes.io/name"</span>: <span class="hljs-string">"aws-load-balancer-controller"</span>,
      },
    },
    <span class="hljs-attr">roleRef</span>: {
      <span class="hljs-attr">apiGroup</span>: <span class="hljs-string">"rbac.authorization.k8s.io"</span>,
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"ClusterRole"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller-role"</span>,
    },
    <span class="hljs-attr">subjects</span>: [
      {
        <span class="hljs-attr">kind</span>: <span class="hljs-string">"ServiceAccount"</span>,
        <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller"</span>,
        <span class="hljs-attr">namespace</span>: <span class="hljs-string">"kube-system"</span>,
      },
    ],
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/aws-load-balancer/resources.js#L505">Cluster Role Binding for the aws load balancer</a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./ClusterRole">ClusterRole</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>ClusterRoleBinding</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types ClusterRoleBinding
" style="position: relative;">gc list --types ClusterRoleBinding
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t ClusterRoleBinding
" style="position: relative;">gc l -t ClusterRoleBinding
</code></pre>
<pre><code class="language-sh hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

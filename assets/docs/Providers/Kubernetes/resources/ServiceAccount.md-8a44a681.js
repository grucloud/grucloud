// docs/Providers/Kubernetes/resources/ServiceAccount.md
var frontmatter = {
	"id": "ServiceAccount",
	"title": "Service Account"
};
var toc = { "children": [{
	"value": "Examples",
	"id": "examples",
	"level": 2,
	"children": [{
		"value": "Create a Service Account",
		"id": "create-a-service-account",
		"level": 3,
		"children": []
	}]
}, {
	"value": "Listing",
	"id": "listing",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="service-account">Service Account</h1>
<p>Provides a <a href="https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/">Kubernetes Service Account</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-service-account">Create a Service Account</h3>
<pre><code class="language-js hljs" data-code="const serviceAccount = provider.makeServiceAccount({
  dependencies: { role: resources.roleLoadBalancer },
  properties: ({ dependencies: { role } }) => ({
    metadata: {
      name: &quot;aws-load-balancer-controller&quot;,
      annotations: {
        &quot;eks.amazonaws.com/role-arn&quot;: role?.live?.Arn,
      },
      labels: {
        &quot;app.kubernetes.io/component&quot;: &quot;controller&quot;,
        &quot;app.kubernetes.io/name&quot;: &quot;aws-load-balancer-controller&quot;,
      },
      namespace: &quot;kube-system&quot;,
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> serviceAccount = provider.<span class="hljs-title function_">makeServiceAccount</span>({
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">role</span>: resources.<span class="hljs-property">roleLoadBalancer</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">(<span class="hljs-params">{ dependencies: { role } }</span>) =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"aws-load-balancer-controller"</span>,
      <span class="hljs-attr">annotations</span>: {
        <span class="hljs-string">"eks.amazonaws.com/role-arn"</span>: role?.<span class="hljs-property">live</span>?.<span class="hljs-property">Arn</span>,
      },
      <span class="hljs-attr">labels</span>: {
        <span class="hljs-string">"app.kubernetes.io/component"</span>: <span class="hljs-string">"controller"</span>,
        <span class="hljs-string">"app.kubernetes.io/name"</span>: <span class="hljs-string">"aws-load-balancer-controller"</span>,
      },
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"kube-system"</span>,
    },
  }),
});
</code></pre>
<h2 id="listing">Listing</h2>
<p>The following command lists the <strong>ServiceAccount</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types ServiceAccount
" style="position: relative;">gc list --types ServiceAccount
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

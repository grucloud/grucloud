// docs/Providers/Kubernetes/resources/Namespace.md
var frontmatter = {
	"id": "Namespace",
	"title": "Namespace"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a namespace",
			"id": "create-a-namespace",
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
		"value": "Listing",
		"id": "listing",
		"level": 2,
		"children": []
	},
	{
		"value": "UsedBy",
		"id": "used-by",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="namespace">Namespace</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/">Kubernetes Namespace</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-namespace">Create a namespace</h3>
<pre><code class="language-js hljs" data-code="const namespace = provider.makeNamespace({
  properties: () => ({
    metadata: {
      name: &quot;myNamespace&quot;,
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> namespace = provider.<span class="hljs-title function_">makeNamespace</span>({
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myNamespace"</span>,
    },
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/starhackit/base/k8sStackBase.js#L16">starhackit</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>Namespace</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types Namespace
" style="position: relative;">gc list --types Namespace
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Nam
" style="position: relative;">gc l -t Nam
</code></pre>
<pre><code class="language-sh hljs" data-code="List Summary:
Provider: k8s
┌─────────────────────────────────────────────────────────────┐
│ k8s                                                         │
├────────────────────┬────────────────────────────────────────┤
│ Namespace          │ cert-manager                           │
│                    │ default                                │
│                    │ kube-node-lease                        │
│                    │ kube-public                            │
│                    │ kube-system                            │
└────────────────────┴────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command &quot;gc list --types Namespace&quot; executed in 1s

" style="position: relative;">List Summary:
Provider: k8s
┌─────────────────────────────────────────────────────────────┐
│ k8s                                                         │
├────────────────────┬────────────────────────────────────────┤
│ Namespace          │ cert-manager                           │
│                    │ default                                │
│                    │ kube-node-lease                        │
│                    │ kube-public                            │
│                    │ kube-system                            │
└────────────────────┴────────────────────────────────────────┘
5 resources, 1 type, 1 provider
Command "gc list --types Namespace" executed in 1s

</code></pre>
<h2 id="used-by">UsedBy</h2>
<ul>
<li><a href="./Deployment">Deployment</a></li>
<li><a href="./StatefulSet">StatefulSet</a></li>
<li><a href="./Ingress">Ingress</a></li>
<li><a href="./ConfigMap">ConfigMap</a></li>
<li><a href="./Secret">Secret</a></li>
<li><a href="./Service">Service</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Kubernetes/resources/ConfigMap.md
var frontmatter = {
	"id": "ConfigMap",
	"title": "ConfigMap"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a config map",
			"id": "create-a-config-map",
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
		"value": "Dependencies",
		"id": "dependencies",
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
var contentHtml = `<h1 id="config-map">ConfigMap</h1>
<p>Provides a <a href="https://kubernetes.io/docs/concepts/configuration/configmap/">Kubernetes ConfigMap</a></p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-config-map">Create a config map</h3>
<pre><code class="language-js hljs" data-code="const configMap = provider.makeConfigMap({
  name: &quot;myConfigMap&quot;,
  properties: () => ({
    metadata: {
      name: &quot;myConfigMap&quot;,
      namespace: &quot;myNamespace&quot;,
    },
    data: {
      POSTGRES_USER: &quot;dbuser&quot;,
      POSTGRES_PASSWORD: &quot;peggy went to the market&quot;,
      POSTGRES_DB: &quot;main&quot;,
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> configMap = provider.<span class="hljs-title function_">makeConfigMap</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myConfigMap"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">metadata</span>: {
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myConfigMap"</span>,
      <span class="hljs-attr">namespace</span>: <span class="hljs-string">"myNamespace"</span>,
    },
    <span class="hljs-attr">data</span>: {
      <span class="hljs-attr">POSTGRES_USER</span>: <span class="hljs-string">"dbuser"</span>,
      <span class="hljs-attr">POSTGRES_PASSWORD</span>: <span class="hljs-string">"peggy went to the market"</span>,
      <span class="hljs-attr">POSTGRES_DB</span>: <span class="hljs-string">"main"</span>,
    },
  }),
});
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/packages/modules/k8s/postgres/iac.js#L21">config map for postgres</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./Namespace">Namespace</a></li>
</ul>
<h2 id="listing">Listing</h2>
<p>The following commands list the <strong>ConfigMap</strong> type:</p>
<pre><code class="language-sh hljs" data-code="gc list --types ConfigMap
" style="position: relative;">gc list --types ConfigMap
</code></pre>
<p>Short version:</p>
<pre><code class="language-sh hljs" data-code="gc l -t Con
" style="position: relative;">gc l -t Con
</code></pre>
<pre><code class="language-sh hljs" data-code="List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ ConfigMap          │ postgres                                                    │
│                    │ rest-server                                                 │
│                    │ aws-auth                                                    │
│                    │ aws-load-balancer-controller-leader                         │
│                    │ cert-manager-cainjector-leader-election                     │
│                    │ cert-manager-cainjector-leader-election-core                │
│                    │ cert-manager-controller                                     │
│                    │ coredns                                                     │
│                    │ cp-vpc-resource-controller                                  │
│                    │ eks-certificates-controller                                 │
│                    │ extension-apiserver-authentication                          │
│                    │ kube-proxy                                                  │
│                    │ kube-proxy-config                                           │
└────────────────────┴─────────────────────────────────────────────────────────────┘
13 resources, 1 type, 2 providers
Command &quot;gc list --types ConfigMap&quot; executed in 4s

" style="position: relative;">List Summary:
Provider: aws
┌──────────────────────────────────────────────────────────────────────────────────┐
│ aws                                                                              │
└──────────────────────────────────────────────────────────────────────────────────┘
Provider: k8s
┌──────────────────────────────────────────────────────────────────────────────────┐
│ k8s                                                                              │
├────────────────────┬─────────────────────────────────────────────────────────────┤
│ ConfigMap          │ postgres                                                    │
│                    │ rest-server                                                 │
│                    │ aws-auth                                                    │
│                    │ aws-load-balancer-controller-leader                         │
│                    │ cert-manager-cainjector-leader-election                     │
│                    │ cert-manager-cainjector-leader-election-core                │
│                    │ cert-manager-controller                                     │
│                    │ coredns                                                     │
│                    │ cp-vpc-resource-controller                                  │
│                    │ eks-certificates-controller                                 │
│                    │ extension-apiserver-authentication                          │
│                    │ kube-proxy                                                  │
│                    │ kube-proxy-config                                           │
└────────────────────┴─────────────────────────────────────────────────────────────┘
13 resources, 1 type, 2 providers
Command "gc list --types ConfigMap" executed in 4s

</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

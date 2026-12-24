// docs/Providers/Kubernetes/K8sRequirements.md
var frontmatter = {
	"id": "K8sRequirements",
	"title": "Requirements"
};
var toc = { "children": [] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "Kubernetes",
		"href": "docs/Providers/Kubernetes/index"
	},
	{
		"name": "Requirements",
		"href": "docs/Providers/Kubernetes/K8sRequirements"
	}
];
var paginationNav = { "previous": {
	"name": "Examples",
	"href": "docs/Providers/Kubernetes/K8sExamples"
} };
var contentHtml = `<h1 id="requirements">Requirements</h1>
<p>Ensure that you have the K8s tools installed: <strong>kubectl</strong></p>
<pre><code class="language-sh hljs" data-code="kubectl version
" style="position: relative;">kubectl version
</code></pre>
<p>Most likely you need to run the system locally, one option is to use <a href="https://minikube.sigs.k8s.io/docs/start/">minikube</a>.</p>
<pre><code class="language-sh hljs" data-code="minikube version
" style="position: relative;">minikube version
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

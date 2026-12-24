// docs/Providers/Kubernetes/K8sExamples.md
var frontmatter = {
	"id": "K8sExamples",
	"title": "Examples"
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
		"name": "Examples",
		"href": "docs/Providers/Kubernetes/K8sExamples"
	}
];
var paginationNav = {
	"previous": {
		"name": "Modules",
		"href": "docs/Providers/Kubernetes/K8sModules"
	},
	"next": {
		"name": "Requirements",
		"href": "docs/Providers/Kubernetes/K8sRequirements"
	}
};
var contentHtml = `<h1 id="examples">Examples</h1>
<p>The quickest way to get started is to delve into a real work example:</p>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/starhackit/minikube">Starhackit on Minikube</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/starhackit/eks-lbc">Starhackit on Amazon EKS with the AWS Load Balancer Controller</a></li>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/starhackit/eks-lean">Starhackit on Amazon EKS, Load Balancer managed by GruCloud</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

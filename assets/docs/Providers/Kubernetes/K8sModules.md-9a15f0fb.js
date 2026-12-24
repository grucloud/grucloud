// docs/Providers/Kubernetes/K8sModules.md
var frontmatter = {
	"id": "K8sModules",
	"title": "Modules"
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
		"name": "Modules",
		"href": "docs/Providers/Kubernetes/K8sModules"
	}
];
var paginationNav = {
	"previous": {
		"name": "Getting Started",
		"href": "docs/Providers/Kubernetes/K8sGettingStarted"
	},
	"next": {
		"name": "Examples",
		"href": "docs/Providers/Kubernetes/K8sExamples"
	}
};
var contentHtml = `<h1 id="modules">Modules</h1>
<p>A Module is a collection of resources packaged with <strong>npm</strong>, the node package manager. These modules can be imported and be used in your project:</p>
<ul>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-cert-manager">@grucloud/module-k8s-cert-manager</a>: provides a set of kubernetes resources to manage SSL certificates, a dependency of the <em>Amazon Load Balancer Controller</em>.</li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-aws-load-balancer">@grucloud/module-k8s-load-balancer</a>: Automates the <a href="https://docs.aws.amazon.com/eks/latest/userguide/aws-load-balancer-controller.html">Amazon Load Balancer Controller</a></li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-postgres">@grucloud/module-k8s-postgres</a>: Defines resources to setup a <a href="https://www.postgresql.org/">Postgres</a> database.</li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-redis">@grucloud/module-k8s-redis</a>: Defines resources to setup <a href="https://redis.io/">Redis</a>.</li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-web-ui-dashboard">@grucloud/module-k8s-web-ui-dashboard</a>: Setup the <a href="https://kubernetes.io/docs/tasks/access-application-cluster/web-ui-dashboard/">Kubernetes Web Ui Dashboard</a></li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-prometheus">@grucloud/module-k8s-prometheus</a>: Monitoring with <a href="https://prometheus.io">Prometheus</a></li>
<li><a href="https://www.npmjs.com/package/@grucloud/module-k8s-crunchy-postgres">@grucloud/module-k8s-crunchy-postgres</a>: Manages the <a href="https://github.com/CrunchyData/postgres-operator">Crunchy Data Postgres Operator</a></li>
</ul>
<p>See the <a href="./K8sExamples">k8s examples</a> how on to consume these modules in your project.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

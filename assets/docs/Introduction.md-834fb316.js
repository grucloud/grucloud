// docs/Introduction.md
var frontmatter = {
	"id": "Introduction",
	"title": "Introduction"
};
var toc = { "children": [
	{
		"value": "What is GruCloud ?",
		"id": "what-is-gru-cloud",
		"level": 2,
		"children": []
	},
	{
		"value": "Getting Started",
		"id": "getting-started",
		"level": 2,
		"children": []
	},
	{
		"value": "Resources List",
		"id": "resources-list",
		"level": 2,
		"children": []
	},
	{
		"value": "Links",
		"id": "links",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [{
	"name": "Introduction",
	"href": "docs/Introduction"
}];
var paginationNav = { "next": {
	"name": "Providers",
	"href": "docs/Providers/Providers"
} };
var contentHtml = `<h1 id="introduction">Introduction</h1>
<h2 id="what-is-gru-cloud">What is GruCloud ?</h2>
<p>GruCloud is a tool for Cloud Solution Architect and DevOps people which allows them to describe and manage cloud infrastructures as Javascript code.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-usecase.svg" alt="grucloud-usecase"></p>
<p>Do you need to create virtual machines, object storage for websites, maintain DNS records, handle SSL certificates, or manage Kubernetes clusters? GruCloud lets you describe and configure these resources with simple Javascript code. The GruCloud CLI interprets this description, connects to the various cloud provider API, and decides what to create, update and destroy.</p>
<blockquote>
<p>A key feature is the ability to generate automatically the target code from the live infrastructure.</p>
</blockquote>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/target-live-infra.dot.svg" alt="target-live-infra.dot.svg"></p>
<p>The next flowchart describes how to use the GruCloud CLI <code>gc</code> to manage your infrastructure:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-workflow.svg" alt="gc-workflow"></p>
<h2 id="getting-started">Getting Started</h2>
<ul>
<li><a href="./Providers/AWS/AwsGettingStarted.md">AWS Getting Started</a></li>
<li><a href="./Providers/Google/GoogleGettingStarted.md">Google Cloud Getting Started</a></li>
<li><a href="./Providers/Azure/AzureGettingStarted.md">Microsoft Azure Getting Started</a></li>
<li><a href="./Providers/Kubernetes/K8sGettingStarted.md">Kubernetes Getting Started</a></li>
</ul>
<h2 id="resources-list">Resources List</h2>
<ul>
<li><a href="./Providers/AWS/Resources/AwsResources.md">AWS Resources</a></li>
<li><a href="./Providers/Google/Resources/GcpResources.md">Google Cloud Resources</a></li>
<li><a href="./Providers/Azure/Resources/AzureResources.md">Microsoft Azure Resources</a></li>
<li><a href="./Providers/Kubernetes/Resources/K8sResources.md">Kubernetes Resources</a></li>
</ul>
<h2 id="links">Links</h2>
<ul>
<li><a href="./GruCloudComparison.md">Comparison between GruCloud, Terraform and AWS CDK</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

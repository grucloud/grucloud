// docs/Providers/Google/GoogleGettingStarted.md
var frontmatter = {
	"id": "GoogleGettingStarted",
	"title": "Getting Started"
};
var toc = { "children": [
	{
		"value": "Use Cases",
		"id": "use-cases",
		"level": 2,
		"children": []
	},
	{
		"value": "Workflow",
		"id": "workflow",
		"level": 2,
		"children": []
	},
	{
		"value": "Requirements",
		"id": "requirements",
		"level": 2,
		"children": [
			{
				"value": "GCP Account",
				"id": "gcp-account",
				"level": 3,
				"children": []
			},
			{
				"value": "gcloud",
				"id": "gcloud",
				"level": 3,
				"children": []
			},
			{
				"value": "Installing the GruCloud CLI",
				"id": "installing-the-gru-cloud-cli",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "GruCloud CLI commands",
		"id": "gru-cloud-cli-commands",
		"level": 2,
		"children": [
			{
				"value": "<code>gc new</code>  Create a new project",
				"id": "gc-new-create-a-new-project",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc init</code>  Initialisation",
				"id": "gc-init-initialisation",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc list</code>  List the live resources",
				"id": "gc-list-list-the-live-resources",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc gencode</code>  Code Generation",
				"id": "gc-gencode-code-generation",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc graph</code>  Target Graph",
				"id": "gc-graph-target-graph",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc tree</code>  Resource mind map",
				"id": "gc-tree-resource-mind-map",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc apply</code>  Update",
				"id": "gc-apply-update",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc destroy</code>  Destroy",
				"id": "gc-destroy-destroy",
				"level": 3,
				"children": []
			}
		]
	},
	{
		"value": "Next Steps",
		"id": "next-steps",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [
	{
		"name": "Providers",
		"href": "docs/Providers/Providers"
	},
	{
		"name": "Google",
		"href": "docs/Providers/Google/index"
	},
	{
		"name": "Getting Started",
		"href": "docs/Providers/Google/GoogleGettingStarted"
	}
];
var paginationNav = { "next": {
	"name": "Requirements",
	"href": "docs/Providers/Google/GoogleRequirements"
} };
var contentHtml = `<h1 id="getting-started">Getting Started</h1>
<p>This document describes how to get started with GruCloud on the Google Cloud Platform.</p>
<h2 id="use-cases">Use Cases</h2>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-usecase.svg" alt="grucloud-usecase"></p>
<h2 id="workflow">Workflow</h2>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-workflow.svg" alt="gc-workflow"></p>
<h2 id="requirements">Requirements</h2>
<h3 id="gcp-account">GCP Account</h3>
<p>Access to the <a href="https://console.cloud.google.com/home/dashboard">GCP console</a> is required to run this tutorial.</p>
<h3 id="gcloud">gcloud</h3>
<p>Ensure the GCP CLI called <a href="https://cloud.google.com/sdk/docs/install">gcloud</a> is installed:</p>
<pre><code class="language-sh hljs" data-code="gcloud -v
" style="position: relative;">gcloud -v
</code></pre>
<pre><code class="language-txt hljs" data-code="Google Cloud SDK 363.0.0
beta 2021.10.29
bq 2.0.71
core 2021.10.29
gsutil 5.4
" style="position: relative;">Google Cloud SDK 363.0.0
beta 2021.10.29
bq 2.0.71
core 2021.10.29
gsutil 5.4
</code></pre>
<h3 id="installing-the-gru-cloud-cli">Installing the GruCloud CLI</h3>
<p>The GruCloud CLI, <code>gc</code>, is written in Javascript running on <a href="https://nodejs.org">Node.js</a></p>
<p>Install it globally with:</p>
<pre><code class="language-sh hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/grucloud-cli-install.svg" alt="gc-cli-install.svg"></p>
<h2 id="gru-cloud-cli-commands">GruCloud CLI commands</h2>
<h3 id="gc-new-create-a-new-project"><code>gc new</code> Create a new project</h3>
<p>The <a href="../cli/New.md">new</a> command guides you on how to create and configure a new project.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-google.svg" alt="gc-new-aws"></p>
<p>Below is the screencast of <strong>gc new</strong>:</p>
 <div>
    <iframe data-autoplay="" src="https://asciinema.org/a/lskiblzLpXqnPsZ5Z1W7Bf2Kd/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe>
</div>
<p>The boilerplate project is now created and configured.</p>
<h3 id="gc-init-initialisation"><code>gc init</code> Initialisation</h3>
<p>A few actions need to be performed before deploying the resources.</p>
<ul>
<li>Setup billing for that project</li>
<li>Enable the API services</li>
<li>Create a service account</li>
<li>Create and save the credential file for this service account</li>
<li>Update the IAM policy by binding roles to the service account</li>
</ul>
<p>Don't worry, these preparation steps are fully automated:</p>
<pre><code class="language-sh hljs" data-code="gc init
" style="position: relative;">gc init
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/7ZjVCYhCV5IpFJix3o8MWCfpm/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe>
</div>
<h3 id="gc-list-list-the-live-resources"><code>gc list</code> List the live resources</h3>
<p>Visualize your current infrastructure with the <a href="../cli/List.md">list</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc list --graph
" style="position: relative;">gc list --graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/vm/artifacts/diagram-live.svg" alt="diagram-live.svg"></p>
<h3 id="gc-gencode-code-generation"><code>gc gencode</code> Code Generation</h3>
<p>The <a href="../cli/GenCode.md">gencode</a> command fetches the live resources and generate the code in <code>resource.js</code></p>
<pre><code class="language-sh hljs" data-code="gc gencode
" style="position: relative;">gc gencode
</code></pre>
<p>The following flowchart explains in more detail the process of generating the code from the live infrastructure.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-gencode.svg" alt="gc-workflow"></p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/cG8dNLRpUbjcpGmg1HajmZdcJ/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe>
</div>
<p>Congratulation, the infrastructure code has been created automatically.</p>
<h3 id="gc-graph-target-graph"><code>gc graph</code> Target Graph</h3>
<p>The <a href="../cli/Graph.md">graph</a> command creates a dependency graph of the target resources:</p>
<pre><code class="language-sh hljs" data-code="gc graph
" style="position: relative;">gc graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/vm/artifacts/diagram-target.svg" alt="diagram-live.svg"></p>
<h3 id="gc-tree-resource-mind-map"><code>gc tree</code> Resource mind map</h3>
<p>Given the target resources defined in <em>resources.js</em>, let's generate a mindmap of the target resources by group and type.</p>
<pre><code class="language-sh hljs" data-code="gc tree
" style="position: relative;">gc tree
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/vm/artifacts/resources-mindmap.svg" alt="diagram-live.svg"></p>
<h3 id="gc-apply-update"><code>gc apply</code> Update</h3>
<p>To update the infrastructure, either use the GCP console and run <strong>gc gencode</strong>, or modify directly the file <strong>resource.js</strong>.
Once done, use the <a href="../cli/Apply.md">apply</a> command to update the infrastructure:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/0VjCmyE8bW8Jq4FdEnFxyjaFd/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 550px"></iframe>
</div>
<h3 id="gc-destroy-destroy"><code>gc destroy</code> Destroy</h3>
<p>To destroy the infrastructure, use the <a href="../cli/Destroy.md">destroy</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/Rla0m3E70stbH5faMTS5ZWAIw/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 550px"></iframe></div>

<h2 id="next-steps">Next Steps</h2>
<ul>
<li>
<p>Browse the various <a href="https://github.com/grucloud/grucloud/tree/main/examples/google">examples</a> which helps to find out how to use this software.</p>
</li>
<li>
<p>Available <a href="./GcpResources.md">GCP Resources</a></p>
</li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

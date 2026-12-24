// docs/Providers/Azure/AzureGettingStarted.md
var frontmatter = {
	"id": "AzureGettingStarted",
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
		"value": "Requirement",
		"id": "requirement",
		"level": 2,
		"children": [
			{
				"value": "Azure Account",
				"id": "azure-account",
				"level": 3,
				"children": []
			},
			{
				"value": "Azure CLI",
				"id": "azure-cli",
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
				"value": "<code>gc list</code>  List the live resources",
				"id": "gc-list-list-the-live-resources",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc gencode</code>  Generate the code",
				"id": "gc-gencode-generate-the-code",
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
				"value": "<code>gc apply</code>  Update the resources",
				"id": "gc-apply-update-the-resources",
				"level": 3,
				"children": []
			},
			{
				"value": "<code>gc destroy</code>  Destroy the resources",
				"id": "gc-destroy-destroy-the-resources",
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
		"name": "Azure",
		"href": "docs/Providers/Azure/index"
	},
	{
		"name": "Getting Started",
		"href": "docs/Providers/Azure/AzureGettingStarted"
	}
];
var paginationNav = { "next": {
	"name": "Requirements",
	"href": "docs/Providers/Azure/AzureRequirements"
} };
var contentHtml = `<h1 id="getting-started">Getting Started</h1>
<p>This document describes how to get started with GruCloud on Azure.</p>
<h2 id="use-cases">Use Cases</h2>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-usecase.svg" alt="grucloud-usecase"></p>
<h2 id="workflow">Workflow</h2>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-workflow.svg" alt="gc-workflow"></p>
<h2 id="requirement">Requirement</h2>
<h3 id="azure-account">Azure Account</h3>
<p>Visit the <a href="https://portal.azure.com">azure portal</a> and ensure you have an azure account as well as a subscription.</p>
<h3 id="azure-cli">Azure CLI</h3>
<p>Install the Azure Command-Line Interface <strong>az</strong> from <a href="https://docs.microsoft.com/en-us/cli/azure/install-azure-cli?view=azure-cli-latest">here</a></p>
<p>At this point, ensure the <strong>az</strong> command is installed:</p>
<pre><code class="language-bash hljs" data-code="az --version
" style="position: relative;">az --version
</code></pre>
<h3 id="installing-the-gru-cloud-cli">Installing the GruCloud CLI</h3>
<p>The GruCloud CLI, <code>gc</code>, is written in Javascript running on <a href="https://nodejs.org">Node.js</a></p>
<p>Install it globally with:</p>
<pre><code class="language-sh hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/grucloud-cli-install.svg" alt="gc-cli-install"></p>
<h2 id="gru-cloud-cli-commands">GruCloud CLI commands</h2>
<h3 id="gc-new-create-a-new-project"><code>gc new</code> Create a new project</h3>
<p>Use the <a href="../cli/New.md">new</a> command to create a new project:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-azure.svg" alt="gc-new-azure"></p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/MFw0YToJlA6BpFgUU3LY2LA1D/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe>
</div>
<p>The boilerplate project is now created and configured.</p>
<h3 id="gc-list-list-the-live-resources"><code>gc list</code> List the live resources</h3>
<p>Visualize your current infrastructure with the <a href="../cli/List.md">list</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc list --graph
" style="position: relative;">gc list --graph
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/zbXkGiXBdDwOXHCJtKvttxv9z/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 550px"></iframe></div>

<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/azure/Compute/vm/artifacts/diagram-live.svg" alt="diagram-live.svg"></p>
<h3 id="gc-gencode-generate-the-code"><code>gc gencode</code> Generate the code</h3>
<p>The <a href="../cli/GenCode.md">gencode</a> command fetches the live resources and generate the code in <code>resource.js</code></p>
<pre><code class="language-sh hljs" data-code="gc gencode
" style="position: relative;">gc gencode
</code></pre>
<p>The following flowchart explains in more detail the process of generating the code from the live infrastructure.</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-gencode.svg" alt="ggc-gencode.svg"></p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/MyAIWObbcxVXLMaBA2A05u3y4/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13762" name="asciicast-iframe-13762" scrolling="no" style="width: 100%; height: 550px"></iframe></div>

<h3 id="gc-graph-target-graph"><code>gc graph</code> Target Graph</h3>
<p>The <a href="../cli/Graph.md">graph</a> command creates a dependency graph of the target resources:</p>
<pre><code class="language-sh hljs" data-code="gc graph
" style="position: relative;">gc graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/azure/Compute/vm/artifacts/diagram-target.svg" alt="diagram-live.svg"></p>
<p>The diagram is written to <code>artifacts/diagram-target.svg</code>. No other tool is needed.</p>
<h3 id="gc-apply-update-the-resources"><code>gc apply</code> Update the resources</h3>
<p>To update the infrastructure, either use the <a href="https://portal.azure.com">Azure portal</a> and run <strong>gc gencode</strong>, or modify directly the file <strong>resource.js</strong>.
Once done, use the <a href="../cli/Apply.md">apply</a> command to update the infrastructure:</p>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/X8nXfxNUnAKVPTORfPRggDbP0/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13763" name="asciicast-iframe-13763" scrolling="no" style="width: 100%; height: 600px"></iframe>
</div>
<h3 id="gc-destroy-destroy-the-resources"><code>gc destroy</code> Destroy the resources</h3>
<p>To destroy the infrastructure, use the <a href="../cli/Destroy.md">destroy</a> command:</p>
<pre><code class="language-sh hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/2pQiYTgZgQD776G077qOHBU64/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13764" name="asciicast-iframe-13764" scrolling="no" style="width: 100%; height: 750px"></iframe>
</div>
<h2 id="next-steps">Next Steps</h2>
<ul>
<li>
<p>Browse the various <a href="https://github.com/grucloud/grucloud/tree/main/examples/azure">examples</a> which helps to find out how to use this software.</p>
</li>
<li>
<p>Available <a href="./AzureResources.md">Azure Resources</a></p>
</li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

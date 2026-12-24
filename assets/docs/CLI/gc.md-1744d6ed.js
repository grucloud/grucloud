// docs/CLI/gc.md
var frontmatter = {
	"id": "gc",
	"title": "gc"
};
var toc = { "children": [] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}];
var paginationNav = { "previous": {
	"name": "Providers",
	"href": "docs/Providers/Providers"
} };
var contentHtml = `<h1 id="gc">gc</h1>
<p>The <strong>gc</strong> command line interface is a short for GruCloud.
It is a <em>node js</em> application which can be installed with <em>npm</em></p>
<pre><code class="language-bash hljs" data-code="npm i -g @grucloud/core
" style="position: relative;">npm i -g @grucloud/core
</code></pre>
<p>Now check that <strong>gc</strong> is installed correctly:</p>
<pre><code class="language-sh hljs" data-code="gc
" style="position: relative;">gc
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc [options] [command]

Options:
  -V, --version                  output the version number
  -i, --infra <file>             infrastructure default is iac.js
  -c, --config <file>            config file, default is config.js
  -r, --resource <file>          additional resource file
  -j, --json <file>              write result to a file in json format
  -d, --workingDirectory <file>  The working directory.
  --noOpen                       Do not open diagram
  -h, --help                     display help for command

Commands:
  info [options]                 Get Information about the current project
  new [options]                  Create a new project
  init|i                         Initialise the cloud providers
  uninit|u                       Un-initialise the cloud providers
  plan|p [options]               Find out which resources need to be deployed or destroyed
  run|r [options]                run onDeployed or onDestroy
  apply|a [options]              Apply the plan, a.k.a deploy the resources
  destroy|d [options]            Destroy the resources
  list|l [options]               List the live resources
  output|o [options]             Output the value of a resource
  graph|gt [options]             Output the target resources in a dot file and a graphical format such as SVG
  tree|t [options]               Output the target resources as a mind map tree
  gencode|c [options]            Generate infrastruture code from deployed resources
  help [command]                 display help for command
" style="position: relative;">Usage: gc [options] [command]

Options:
  -V, --version                  output the version number
  -i, --infra &lt;file&gt;             infrastructure default is iac.js
  -c, --config &lt;file&gt;            config file, default is config.js
  -r, --resource &lt;file&gt;          additional resource file
  -j, --json &lt;file&gt;              write result to a file in json format
  -d, --workingDirectory &lt;file&gt;  The working directory.
  --noOpen                       Do not open diagram
  -h, --help                     display help for command

Commands:
  info [options]                 Get Information about the current project
  new [options]                  Create a new project
  init|i                         Initialise the cloud providers
  uninit|u                       Un-initialise the cloud providers
  plan|p [options]               Find out which resources need to be deployed or destroyed
  run|r [options]                run onDeployed or onDestroy
  apply|a [options]              Apply the plan, a.k.a deploy the resources
  destroy|d [options]            Destroy the resources
  list|l [options]               List the live resources
  output|o [options]             Output the value of a resource
  graph|gt [options]             Output the target resources in a dot file and a graphical format such as SVG
  tree|t [options]               Output the target resources as a mind map tree
  gencode|c [options]            Generate infrastruture code from deployed resources
  help [command]                 display help for command
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

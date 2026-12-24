// docs/CLI/Graph.md
var frontmatter = {
	"id": "Graph",
	"title": "gc graph"
};
var toc = { "children": [{
	"value": "Command Options",
	"id": "command-options",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc graph",
	"href": "docs/CLI/Graph"
}];
var paginationNav = { "previous": {
	"name": "gc tree",
	"href": "docs/CLI/Tree"
} };
var contentHtml = `<h1 id="gc-graph">gc graph</h1>
<p>The <strong>graph</strong> command generates an SVG diagram of the target resources and their dependencies.</p>
<pre><code class="language-sh hljs" data-code="gc graph
" style="position: relative;">gc graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/RDS/aurora-v2/artifacts/diagram-target.svg" alt="diagram-target.svg"></p>
<p>The diagram is written to <code>artifacts/diagram-target.svg</code>. No other tool is needed. Use <code>--svg-file</code> to change the file.</p>
<h2 id="command-options">Command Options</h2>
<pre><code class="language-sh hljs" data-code="gc help graph
" style="position: relative;">gc help graph
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc graph|gt [options]

Output the target resources in SVG

Options:
  --svg-file <svgFile>         output filename for the target diagram (default:
                               &quot;artifacts/diagram-target.svg&quot;)
  --title <value>              diagram title (default: &quot;subnet-simple&quot;)
  -e, --types-exclude <value>  Exclude by type, multiple values allowed
  -p, --provider <value>       Filter by provider, multiple values allowed
  -h, --help                   display help for command
" style="position: relative;">Usage: gc graph|gt [options]

Output the target resources in SVG

Options:
  --svg-file &lt;svgFile&gt;         output filename for the target diagram (default:
                               "artifacts/diagram-target.svg")
  --title &lt;value&gt;              diagram title (default: "subnet-simple")
  -e, --types-exclude &lt;value&gt;  Exclude by type, multiple values allowed
  -p, --provider &lt;value&gt;       Filter by provider, multiple values allowed
  -h, --help                   display help for command
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

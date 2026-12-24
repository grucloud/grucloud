// docs/CLI/Output.md
var frontmatter = {
	"id": "Output",
	"title": "gc output"
};
var toc = { "children": [{
	"value": "Command options",
	"id": "command-options",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="gc-output">gc output</h1>
<p>The <strong>output</strong> commands queries the current live resources information</p>
<pre><code class="language-sh hljs" data-code="gc output --type Ip --name myip --field address
" style="position: relative;">gc output --type Ip --name myip --field address
</code></pre>
<h2 id="command-options">Command options</h2>
<pre><code class="language-sh hljs" data-code="gc output --help
" style="position: relative;">gc output --help
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc output|o [options]

Output the value of a resource

Options:
  -n, --name <value>      resource name
  -t, --type <value>      resource type
  -f, --field <value>     the resource field to get
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
" style="position: relative;">Usage: gc output|o [options]

Output the value of a resource

Options:
  -n, --name &lt;value&gt;      resource name
  -t, --type &lt;value&gt;      resource type
  -f, --field &lt;value&gt;     the resource field to get
  -p, --provider &lt;value&gt;  Filter by provider, multiple values allowed
  -h, --help              display help for command
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

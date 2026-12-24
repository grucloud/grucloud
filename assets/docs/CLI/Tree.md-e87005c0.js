// docs/CLI/Tree.md
var frontmatter = {
	"id": "Tree",
	"title": "gc tree"
};
var toc = { "children": [{
	"value": "Help",
	"id": "help",
	"level": 2,
	"children": []
}, {
	"value": "Example",
	"id": "example",
	"level": 2,
	"children": [{
		"value": "Alias",
		"id": "alias",
		"level": 3,
		"children": []
	}, {
		"value": "Full",
		"id": "full",
		"level": 3,
		"children": []
	}]
}] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc tree",
	"href": "docs/CLI/Tree"
}];
var paginationNav = {
	"previous": {
		"name": "gc destroy",
		"href": "docs/CLI/Destroy"
	},
	"next": {
		"name": "gc graph",
		"href": "docs/CLI/Graph"
	}
};
var contentHtml = `<h1 id="gc-tree">gc tree</h1>
<p>The <strong>tree</strong> command generates a mind map tree of the target resources as an SVG file.</p>
<pre><code data-code="gc tree
" class="hljs" style="position: relative;">gc tree
</code></pre>
<p>The diagram is rendered by <a href="https://github.com/grucloud/mindmap">@grucloud/mindmap</a>, a plain JavaScript renderer for the <a href="https://plantuml.com/mindmap-diagram">PlantUML mind map</a> syntax. Java and plantuml.jar are not required.</p>
<h2 id="help">Help</h2>
<pre><code class="language-sh hljs" data-code="gc tree --help
" style="position: relative;">gc tree --help
</code></pre>
<pre><code class="language-txt hljs" data-code="Output the target resources as a mind map tree

Options:
  --svg-file <svgFile>    output filename for the resource mind map (default:
                          &quot;artifacts/resources-mindmap.svg&quot;)
  --title <value>         title (default: &quot;multi&quot;)
  -f, --full              display resources name
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
" style="position: relative;">Output the target resources as a mind map tree

Options:
  --svg-file &lt;svgFile&gt;    output filename for the resource mind map (default:
                          "artifacts/resources-mindmap.svg")
  --title &lt;value&gt;         title (default: "multi")
  -f, --full              display resources name
  -p, --provider &lt;value&gt;  Filter by provider, multiple values allowed
  -h, --help              display help for command
</code></pre>
<h2 id="example">Example</h2>
<h3 id="alias">Alias</h3>
<pre><code class="language-sh hljs" data-code="gc t
" style="position: relative;">gc t
</code></pre>
<p>A kubernetes cluster running on AWS EKS:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/eks-lean/resources-mindmap.svg" alt="tree-eks"></p>
<h3 id="full">Full</h3>
<pre><code class="language-sh hljs" data-code="gc tree --full --svg-file resources-all-mindmap.svg
" style="position: relative;">gc tree --full --svg-file resources-all-mindmap.svg
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/starhackit/eks-lean/resources-all-mindmap.svg" alt="tree-eks"></p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Google/resources/compute/Project.md
var frontmatter = {
	"id": "Project",
	"title": "Project"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 3,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "Gcloud CLI",
		"id": "gcloud-cli",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="project">Project</h1>
<p>Manages a <a href="https://cloud.google.com/resource-manager/reference/rest/v1/projects">Project</a></p>
<pre><code class="language-js hljs" data-code="provider.makeProject({ name: &quot;myproject&quot; });
" style="position: relative;">provider.<span class="hljs-title function_">makeProject</span>({ <span class="hljs-attr">name</span>: <span class="hljs-string">"myproject"</span> });
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/resource-manager/reference/rest/v1/projects/create">all properties</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./VmInstance.md">Vm Instance</a></li>
</ul>
<h3 id="gcloud-cli">Gcloud CLI</h3>
<pre><code data-code="gcloud organizations list

gcloud projects list
" class="hljs" style="position: relative;">gcloud organizations list

gcloud projects list
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

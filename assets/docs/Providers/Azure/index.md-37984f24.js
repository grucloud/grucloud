// docs/Providers/Azure/index.md
var frontmatter = {
	"id": "Azure",
	"title": "Azure"
};
var toc = { "children": [] };
var breadcrumbs = [{
	"name": "Providers",
	"href": "docs/Providers/Providers"
}, {
	"name": "Azure",
	"href": "docs/Providers/Azure/index"
}];
var paginationNav = {
	"previous": {
		"name": "AWS",
		"href": "docs/Providers/AWS/index"
	},
	"next": {
		"name": "Google",
		"href": "docs/Providers/Google/index"
	}
};
var contentHtml = `<h1 id="azure">Azure</h1>
<p>This is the documentation for the GruCloud Azure Provider.</p>
<ul>
<li><a href="./AzureGettingStarted.md">Getting Started</a></li>
<li><a href="./AzureResources.md">Resources List</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

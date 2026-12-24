// docs/CLI/Init.md
var frontmatter = {
	"id": "Init",
	"title": "gc init"
};
var toc = { "children": [{
	"value": "Providers",
	"id": "providers",
	"level": 2,
	"children": [
		{
			"value": "AWS",
			"id": "aws",
			"level": 3,
			"children": []
		},
		{
			"value": "Azure",
			"id": "azure",
			"level": 3,
			"children": []
		},
		{
			"value": "Google",
			"id": "google",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc init",
	"href": "docs/CLI/Init"
}];
var paginationNav = {
	"previous": {
		"name": "gc new",
		"href": "docs/CLI/New"
	},
	"next": {
		"name": "gc list",
		"href": "docs/CLI/List"
	}
};
var contentHtml = `<h1 id="gc-init">gc init</h1>
<p>The <strong>init</strong> commands initialises the providers.</p>
<pre><code class="language-sh hljs" data-code="gc init
" style="position: relative;">gc init
</code></pre>
<p>The exact procedure depends on the provider, however, most of them perform the following tasks:</p>
<ul>
<li>Check if the provider's CLI is installed.</li>
<li>Authenticate to the cloud provider.</li>
<li>Set region and zone.</li>
</ul>
<h2 id="providers">Providers</h2>
<h3 id="aws">AWS</h3>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-init-aws.svg" alt="gc-init-aws"></p>
<h3 id="azure">Azure</h3>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-init-azure.svg" alt="gc-init-azure"></p>
<h3 id="google">Google</h3>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-init-google.svg" alt="gc-init-google"></p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

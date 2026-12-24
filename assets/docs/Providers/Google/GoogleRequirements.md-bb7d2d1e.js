// docs/Providers/Google/GoogleRequirements.md
var frontmatter = {
	"id": "GoogleRequirements",
	"title": "Requirements"
};
var toc = { "children": [
	{
		"value": "Gcloud",
		"id": "gcloud",
		"level": 2,
		"children": []
	},
	{
		"value": "Initialise gcloud",
		"id": "initialise-gcloud",
		"level": 2,
		"children": []
	},
	{
		"value": "SSH keys",
		"id": "ssh-keys",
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
		"name": "Requirements",
		"href": "docs/Providers/Google/GoogleRequirements"
	}
];
var paginationNav = { "previous": {
	"name": "Getting Started",
	"href": "docs/Providers/Google/GoogleGettingStarted"
} };
var contentHtml = `<h1 id="requirements">Requirements</h1>
<h2 id="gcloud">Gcloud</h2>
<p>Ensure <strong>gcloud</strong> is installed:</p>
<pre><code data-code="\$ gcloud -v
Google Cloud SDK 288.0.0
bq 2.0.56
core 2020.04.03
gsutil 4.49

" class="hljs" style="position: relative;"><span class="hljs-meta prompt_">\$ </span>gcloud -v
Google Cloud SDK 288.0.0
bq 2.0.56
core 2020.04.03
gsutil 4.49

</code></pre>
<h2 id="initialise-gcloud">Initialise gcloud</h2>
<p>Initialise gcloud in order to authenticate your user, as well and setting the default region and zone:</p>
<pre><code class="language-sh hljs" data-code="gcloud init
" style="position: relative;">gcloud init
</code></pre>
<p>Check the config at any time with:</p>
<pre><code class="language-sh hljs" data-code="gcloud config list
" style="position: relative;">gcloud config list
</code></pre>
<h2 id="ssh-keys">SSH keys</h2>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys list
" style="position: relative;">gcloud compute os-login ssh-keys list
</code></pre>
<p>Upload your ssh keys:</p>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys add --key-file .ssh/id_rsa.pub
" style="position: relative;">gcloud compute os-login ssh-keys add --key-file .ssh/id_rsa.pub
</code></pre>
<p>Describe a key</p>
<pre><code class="language-sh hljs" data-code="gcloud compute os-login ssh-keys describe --key=ad1811081881c04dad627f96b5d20ddd41fd44e31e76fc259c3e2534f75a190b
" style="position: relative;">gcloud compute os-login ssh-keys describe --key=ad1811081881c04dad627f96b5d20ddd41fd44e31e76fc259c3e2534f75a190b
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

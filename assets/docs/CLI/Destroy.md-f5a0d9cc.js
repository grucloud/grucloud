// docs/CLI/Destroy.md
var frontmatter = {
	"id": "Destroy",
	"title": "gc destroy"
};
var toc = { "children": [{
	"value": "Command Options",
	"id": "command-options",
	"level": 2,
	"children": [
		{
			"value": "alias",
			"id": "alias",
			"level": 3,
			"children": []
		},
		{
			"value": "force",
			"id": "force",
			"level": 3,
			"children": []
		},
		{
			"value": "all",
			"id": "all",
			"level": 3,
			"children": []
		},
		{
			"value": "types",
			"id": "types",
			"level": 3,
			"children": []
		},
		{
			"value": "name",
			"id": "name",
			"level": 3,
			"children": []
		},
		{
			"value": "id",
			"id": "id",
			"level": 3,
			"children": []
		},
		{
			"value": "provider",
			"id": "provider",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc destroy",
	"href": "docs/CLI/Destroy"
}];
var paginationNav = {
	"previous": {
		"name": "gc apply",
		"href": "docs/CLI/Apply"
	},
	"next": {
		"name": "gc tree",
		"href": "docs/CLI/Tree"
	}
};
var contentHtml = `<h1 id="gc-destroy">gc destroy</h1>
<p>The <strong>destroy</strong> command destroys the resources which has been previously deployed.</p>
<pre><code class="language-sh hljs" data-code="gc destroy
" style="position: relative;">gc destroy
</code></pre>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/0lD2ub5ltJCEifqifCWGNYAg6/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 600px"></iframe></div>

<h2 id="command-options">Command Options</h2>
<pre><code class="language-sh hljs" data-code="gc help destroy
" style="position: relative;">gc help destroy
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc destroy|d [options]

Destroy the resources

Options:
  -f, --force                  force destroy, will not prompt user
  -p, --provider <value>       Filter by provider, multiple values allowed
  -t, --types <value>          Include by type, multiple values allowed
  --group <value>              Include by group, multiple values allowed
  -e, --types-exclude <value>  Exclude by type, multiple values allowed
  -a, --all                    destroy all resources including those not managed by us
  -n, --name <value>           destroy by name
  --id <value>                 destroy by id
  -h, --help                   display help for command
" style="position: relative;">Usage: gc destroy|d [options]

Destroy the resources

Options:
  -f, --force                  force destroy, will not prompt user
  -p, --provider &lt;value&gt;       Filter by provider, multiple values allowed
  -t, --types &lt;value&gt;          Include by type, multiple values allowed
  --group &lt;value&gt;              Include by group, multiple values allowed
  -e, --types-exclude &lt;value&gt;  Exclude by type, multiple values allowed
  -a, --all                    destroy all resources including those not managed by us
  -n, --name &lt;value&gt;           destroy by name
  --id &lt;value&gt;                 destroy by id
  -h, --help                   display help for command
</code></pre>
<h3 id="alias">alias</h3>
<p>The command alias is <em>d</em></p>
<pre><code class="language-sh hljs" data-code="gc d
" style="position: relative;">gc d
</code></pre>
<h3 id="force">force</h3>
<p>The <strong>force</strong> option to not prompt the user to destroy the resources:</p>
<pre><code class="language-sh hljs" data-code="gc destroy --force
" style="position: relative;">gc destroy --force
</code></pre>
<h3 id="all">all</h3>
<p>By default, the destroy command only destroys the resources that has been created by this application.
The <strong>all</strong> options destroys resources that has deployed ouside this application.</p>
<pre><code class="language-sh hljs" data-code="gc destroy --all
" style="position: relative;">gc destroy --all
</code></pre>
<h3 id="types">types</h3>
<p>The <strong>types</strong> option allows to destroy resources of a given type:</p>
<pre><code class="language-sh hljs" data-code="gc destroy --types Server
" style="position: relative;">gc destroy --types Server
</code></pre>
<p>Example with multiple types:</p>
<pre><code class="language-sh hljs" data-code="gc destroy --types Server --types Volume
" style="position: relative;">gc destroy --types Server --types Volume
</code></pre>
<h3 id="name">name</h3>
<p>The <strong>name</strong> option allows to destroy a specific resource given its name:</p>
<pre><code class="language-sh hljs" data-code="gc destroy --name web-server
" style="position: relative;">gc destroy --name web-server
</code></pre>
<h3 id="id">id</h3>
<p>The <strong>id</strong> option allows to destroy a specific resource given its id:</p>
<pre><code class="language-sh hljs" data-code="gc destroy --name ewBMe9BLC
" style="position: relative;">gc destroy --name ewBMe9BLC
</code></pre>
<h3 id="provider">provider</h3>
<p>The <strong>provider</strong> option allows to destroy resources of a given provider.</p>
<pre><code class="language-sh hljs" data-code="gc destroy --provider mock
" style="position: relative;">gc destroy --provider mock
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/CLI/Apply.md
var frontmatter = {
	"id": "Apply",
	"title": "gc apply"
};
var toc = { "children": [
	{
		"value": "Command",
		"id": "command",
		"level": 2,
		"children": []
	},
	{
		"value": "Screencast",
		"id": "screencast",
		"level": 2,
		"children": []
	},
	{
		"value": "Command options",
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
				"value": "provider",
				"id": "provider",
				"level": 3,
				"children": []
			}
		]
	}
] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc apply",
	"href": "docs/CLI/Apply"
}];
var paginationNav = {
	"previous": {
		"name": "gc plan",
		"href": "docs/CLI/Plan"
	},
	"next": {
		"name": "gc destroy",
		"href": "docs/CLI/Destroy"
	}
};
var contentHtml = `<h1 id="gc-apply">gc apply</h1>
<p>The <strong>apply</strong> commands effectively deploys the resources. It first finds out which resources has to be deployed by running the <strong>plan</strong> command. The user is prompted to confirm the plan.</p>
<h2 id="command">Command</h2>
<pre><code class="language-sh hljs" data-code="gc apply
" style="position: relative;">gc apply
</code></pre>
<h2 id="screencast">Screencast</h2>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/fSjitJBdZt7qoIGPbIemGk3rq/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%;height: 500px"></iframe>
</div>
<h2 id="command-options">Command options</h2>
<pre><code class="language-sh hljs" data-code="gc help apply
" style="position: relative;">gc help apply
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc apply|a [options]

Apply the plan, a.k.a deploy the resources

Options:
  -f, --force             force deploy, will not prompt user
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
" style="position: relative;">Usage: gc apply|a [options]

Apply the plan, a.k.a deploy the resources

Options:
  -f, --force             force deploy, will not prompt user
  -p, --provider &lt;value&gt;  Filter by provider, multiple values allowed
  -h, --help              display help for command
</code></pre>
<h3 id="alias">alias</h3>
<p>The command alias is <em>a</em></p>
<pre><code class="language-sh hljs" data-code="gc a
" style="position: relative;">gc a
</code></pre>
<h3 id="force">force</h3>
<p>The <strong>force</strong> option do not prompt the user to apply the plan</p>
<pre><code class="language-sh hljs" data-code="gc apply --force
" style="position: relative;">gc apply --force
</code></pre>
<h3 id="provider">provider</h3>
<p>The <strong>provider</strong> option allows to apply for a specific set of providers</p>
<pre><code class="language-sh hljs" data-code="gc apply --provider aws
" style="position: relative;">gc apply --provider aws
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

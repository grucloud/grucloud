// docs/CLI/Hook.md
var frontmatter = {
	"id": "Hook",
	"title": "gc run"
};
var toc = { "children": [{
	"value": "Command options",
	"id": "command-options",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="gc-run">gc run</h1>
<p>The <strong>run</strong> command executes the hooks when the infrastructure is being deployed and destroyed.</p>
<p>They are 2 types of hooks:</p>
<ul>
<li>provider hook: run per provider.</li>
<li>global hook: run globally for all providers.</li>
</ul>
<p>Execute the provider hooks when the infrastructure is deployed:</p>
<pre><code class="language-sh hljs" data-code="gc run --onDeployed
" style="position: relative;">gc run --onDeployed
</code></pre>
<p>Execute the global hook when the infrastructure is deployed:</p>
<pre><code class="language-sh hljs" data-code="gc run --onDeployedGlobal
" style="position: relative;">gc run --onDeployedGlobal
</code></pre>
<h2 id="command-options">Command options</h2>
<pre><code class="language-sh hljs" data-code="gc run --help
" style="position: relative;">gc run --help
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc run|r [options]

Run the hooks

Options:
  --onDeployed            Run Post Deploy Hook
  --onDeployedGlobal      Run Global Post Deploy Hook
  --onDestroyed           Run Post Destroy Hook
  --onDestroyedGlobal     Run Global Post Destroy Hook
  -p, --provider <value>  Filter by provider, multiple values allowed
  -h, --help              display help for command
" style="position: relative;">Usage: gc run|r [options]

Run the hooks

Options:
  --onDeployed            Run Post Deploy Hook
  --onDeployedGlobal      Run Global Post Deploy Hook
  --onDestroyed           Run Post Destroy Hook
  --onDestroyedGlobal     Run Global Post Destroy Hook
  -p, --provider &lt;value&gt;  Filter by provider, multiple values allowed
  -h, --help              display help for command
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

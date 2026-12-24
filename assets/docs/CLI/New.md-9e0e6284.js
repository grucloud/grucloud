// docs/CLI/New.md
var frontmatter = {
	"id": "New",
	"title": "gc new"
};
var toc = { "children": [{
	"value": "Command Options",
	"id": "command-options",
	"level": 2,
	"children": []
}, {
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
	"name": "gc new",
	"href": "docs/CLI/New"
}];
var paginationNav = { "next": {
	"name": "gc init",
	"href": "docs/CLI/Init"
} };
var contentHtml = `<h1 id="gc-new">gc new</h1>
<p>The <strong>new</strong> commands create an empty project for AWS, Azure and GCP.</p>
<h2 id="command-options">Command Options</h2>
<pre><code class="language-sh hljs" data-code="gc help new
" style="position: relative;">gc help new
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc new [options]

Create a new project

Options:
  -p, --profile <string>  AWS only: The AWS profile (default: &quot;default&quot;)
  -h, --help              display help for command
" style="position: relative;">Usage: gc new [options]

Create a new project

Options:
  -p, --profile &lt;string&gt;  AWS only: The AWS profile (default: "default")
  -h, --help              display help for command
</code></pre>
<h2 id="providers">Providers</h2>
<h3 id="aws">AWS</h3>
<p>Flowchart for creating a new AWS project:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-aws.svg" alt="gc-new-aws"></p>
<p>Example of the CLI output:</p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/daLrxnF4qNuuUksSugIBjmi2F/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe>
</div>
<h3 id="azure">Azure</h3>
<p>Flowchart for creating a new Azure project:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-azure.svg" alt="gc-new-azure"></p>
<p>Example of the CLI output:</p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/MFw0YToJlA6BpFgUU3LY2LA1D/iframe?autoplay=true&amp;speed=2&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 500px"></iframe></div>

<h3 id="google">Google</h3>
<p>Flowchart for creating a new GCP project:</p>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/bausaurus/plantuml/gc-new-google.svg" alt="gc-new-google"></p>
<p>Example of the CLI output:</p>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/lskiblzLpXqnPsZ5Z1W7Bf2Kd/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 530px"></iframe></div>
`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

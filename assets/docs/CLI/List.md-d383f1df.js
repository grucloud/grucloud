// docs/CLI/List.md
var frontmatter = {
	"id": "List",
	"title": "gc list"
};
var toc = { "children": [{
	"value": "Screencast",
	"id": "screencast",
	"level": 2,
	"children": []
}, {
	"value": "Command Options",
	"id": "command-options",
	"level": 2,
	"children": [
		{
			"value": "graph",
			"id": "graph",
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
			"value": "types",
			"id": "types",
			"level": 3,
			"children": []
		},
		{
			"value": "types-exclude",
			"id": "types-exclude",
			"level": 3,
			"children": []
		},
		{
			"value": "our",
			"id": "our",
			"level": 3,
			"children": []
		},
		{
			"value": "canBeDeleted",
			"id": "can-be-deleted",
			"level": 3,
			"children": []
		},
		{
			"value": "--default-exclude",
			"id": "default-exclude",
			"level": 3,
			"children": []
		},
		{
			"value": "provider",
			"id": "provider",
			"level": 3,
			"children": []
		},
		{
			"value": "resource-group",
			"id": "resource-group",
			"level": 3,
			"children": []
		}
	]
}] };
var breadcrumbs = [{
	"name": "CLI",
	"href": "docs/CLI/gc"
}, {
	"name": "gc list",
	"href": "docs/CLI/List"
}];
var paginationNav = {
	"previous": {
		"name": "gc init",
		"href": "docs/CLI/Init"
	},
	"next": {
		"name": "gc plan",
		"href": "docs/CLI/Plan"
	}
};
var contentHtml = `<h1 id="gc-list">gc list</h1>
<p>The <strong>list</strong> commands lists the live resources.</p>
<h2 id="screencast">Screencast</h2>
<div>
    <iframe data-autoplay="" src="https://asciinema.org/a/JXYoBtVZKtiZ6BmIhgWCEpIho/iframe?autoplay=true&amp;speed=1&amp;loop=true" id="asciicast-iframe-13761" name="asciicast-iframe-13761" scrolling="no" style="width: 100%; height: 600px"></iframe></div>

<h2 id="command-options">Command Options</h2>
<pre><code class="language-sh hljs" data-code="gc help list
" style="position: relative;">gc help list
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc list|l [options]

List the live resources

Options:
  -j, --json <file>            write inventory to a file in json format
                               (default: &quot;artifacts/inventory.json&quot;)
  --no-inventory-fetch         do not fetch the inventory
  -g, --graph                  create an SVG representation of the live
                               infrastructure
  --include-all                include default-excluded groups (e.g. IAM) in
                               the live diagram
  -a, --all                    List also read-only resources
  -n, --name <value>           List by name
  --id <value>                 List by id
  -o, --our                    List only our managed resources
  --default-exclude            Exclude the default resources, i.e VPC and
                               Subnet
  -e, --types-exclude <value>  Exclude by type, multiple values allowed
  -d, --canBeDeleted           display resources which can be deleted, a.k.a
                               non default resources
  -p, --provider <value>       Filter by provider, multiple values allowed
  --resource-group <value>     Azure only: Filter by resource groups, multiple
                               values allowed
  -t, --types <value>          Include by type, multiple values allowed
  --svg-file <svgFile>         output filename for the live diagram (default:
                               &quot;artifacts/diagram-live.svg&quot;)
  --title <value>              diagram title (default: &quot;empty&quot;)
  -h, --help                   display help for command
" style="position: relative;">Usage: gc list|l [options]

List the live resources

Options:
  -j, --json &lt;file&gt;            write inventory to a file in json format
                               (default: "artifacts/inventory.json")
  --no-inventory-fetch         do not fetch the inventory
  -g, --graph                  create an SVG representation of the live
                               infrastructure
  --include-all                include default-excluded groups (e.g. IAM) in
                               the live diagram
  -a, --all                    List also read-only resources
  -n, --name &lt;value&gt;           List by name
  --id &lt;value&gt;                 List by id
  -o, --our                    List only our managed resources
  --default-exclude            Exclude the default resources, i.e VPC and
                               Subnet
  -e, --types-exclude &lt;value&gt;  Exclude by type, multiple values allowed
  -d, --canBeDeleted           display resources which can be deleted, a.k.a
                               non default resources
  -p, --provider &lt;value&gt;       Filter by provider, multiple values allowed
  --resource-group &lt;value&gt;     Azure only: Filter by resource groups, multiple
                               values allowed
  -t, --types &lt;value&gt;          Include by type, multiple values allowed
  --svg-file &lt;svgFile&gt;         output filename for the live diagram (default:
                               "artifacts/diagram-live.svg")
  --title &lt;value&gt;              diagram title (default: "empty")
  -h, --help                   display help for command
</code></pre>
<h3 id="graph">graph</h3>
<p>Produces a diagram depicting the lives resources and their associations.</p>
<pre><code class="language-sh hljs" data-code="gc list --graph
" style="position: relative;">gc list --graph
</code></pre>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/aws/EC2/Instance/ec2-vpc/artifacts/diagram-live.svg" alt="diagram-live.svg"></p>
<p>The diagram is written to <code>artifacts/diagram-live.svg</code>. No other tool is needed. Use <code>--svg-file</code> to change the file.</p>
<h3 id="all">all</h3>
<p>The <strong>all</strong> option also display list-only resources which are resources not created/deleted by this application. For instance the AWS KeyPair resource is a considered as list-only.</p>
<pre><code class="language-sh hljs" data-code="gc list --all
" style="position: relative;">gc list --all
</code></pre>
<h3 id="name">name</h3>
<p>The <strong>name</strong> option lists the resource given its name:</p>
<pre><code class="language-sh hljs" data-code="gc list --name web-server
" style="position: relative;">gc list --name web-server
</code></pre>
<h3 id="id">id</h3>
<p>The <strong>id</strong> option lists the resource given its id:</p>
<pre><code class="language-sh hljs" data-code="gc list --name ewBMe9BLC
" style="position: relative;">gc list --name ewBMe9BLC
</code></pre>
<h3 id="types">types</h3>
<p>The <strong>types</strong> option lists the resources filtering by types</p>
<pre><code class="language-sh hljs" data-code="gc list --types Server
" style="position: relative;">gc list --types Server
</code></pre>
<p>The <strong>types</strong> option is repeatable:</p>
<pre><code class="language-sh hljs" data-code="gc list --types Server --types SecurityGroup
" style="position: relative;">gc list --types Server --types SecurityGroup
</code></pre>
<h3 id="types-exclude">types-exclude</h3>
<p>The <strong>--types-exclude</strong> option excludes one or more types:</p>
<pre><code class="language-sh hljs" data-code="gc list --graph  --types-exclude Certificate --types-exclude Route53Domain --types-exclude NetworkInterface
" style="position: relative;">gc list --graph  --types-exclude Certificate --types-exclude Route53Domain --types-exclude NetworkInterface
</code></pre>
<h3 id="our">our</h3>
<p>The <strong>our</strong> option only list resources deployed by this application</p>
<pre><code class="language-sh hljs" data-code="gc list --our
" style="position: relative;">gc list --our
</code></pre>
<h3 id="can-be-deleted">canBeDeleted</h3>
<p>The <strong>canBeDeleted</strong> option only lists resources that can be deleted by this application. For instance, the default AWS VPC for instance cannot be deleted and will not show up with this option.</p>
<pre><code class="language-sh hljs" data-code="gc list --canBeDeleted
" style="position: relative;">gc list --canBeDeleted
</code></pre>
<h3 id="default-exclude">--default-exclude</h3>
<p>The <strong>--default-exclude</strong> option excludes the default resources such as VPC, subnet and security group.</p>
<pre><code class="language-sh hljs" data-code="gc list --default-exclude
" style="position: relative;">gc list --default-exclude
</code></pre>
<h3 id="provider">provider</h3>
<p>The <strong>provider</strong> option only lists resources for a given provider</p>
<pre><code class="language-sh hljs" data-code="gc list --provider=aws
" style="position: relative;">gc list --provider=aws
</code></pre>
<h3 id="resource-group">resource-group</h3>
<p>The <strong>resource-group</strong> option filters based on the resource group. Azure only.</p>
<pre><code class="language-sh hljs" data-code="gc list --resource-group=my-rg
" style="position: relative;">gc list --resource-group=my-rg
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/CLI/GenCode.md
var frontmatter = {
	"id": "GenCode",
	"title": "gc gencode"
};
var toc = { "children": [{
	"value": "Command Options",
	"id": "command-options",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="gc-gencode">gc gencode</h1>
<p>The <strong>gencode</strong> commands generates the code from the live infrastructure.</p>
<h2 id="command-options">Command Options</h2>
<pre><code class="language-sh hljs" data-code="gc help gencode
" style="position: relative;">gc help gencode
</code></pre>
<pre><code class="language-txt hljs" data-code="Usage: gc gencode|c [options]

Generate infrastruture code from deployed resources

Options:
  -t, --types <value>          Include by type, multiple values allowed
  --group <value>              Include by group, multiple values allowed
  -e, --types-exclude <value>  Exclude by type, multiple values allowed
  --resource-group <value>     Azure only: Filter by resource groups, multiple values allowed
  --inventory <file>           resources inventory (default: &quot;artifacts/inventory.json&quot;)
  --no-inventory-fetch         do not fetch the inventory
  --download                   download the assets, i.e S3 Object
  -o, --outputDir <file>       output directory (default: &quot;&quot;)
  --outputFile <file>          output filename (default: &quot;resources&quot;)
  --outputEnv <file>           default.env environment variables (default: &quot;default.template.env&quot;)
  -m, --mapping <file>         mapping file (default: &quot;mapping.json&quot;)
  --no-prompt                  no prompt for saving
  -p, --provider <value>       Filter by provider, multiple values allowed
  -h, --help                   display help for command
" style="position: relative;">Usage: gc gencode|c [options]

Generate infrastruture code from deployed resources

Options:
  -t, --types &lt;value&gt;          Include by type, multiple values allowed
  --group &lt;value&gt;              Include by group, multiple values allowed
  -e, --types-exclude &lt;value&gt;  Exclude by type, multiple values allowed
  --resource-group &lt;value&gt;     Azure only: Filter by resource groups, multiple values allowed
  --inventory &lt;file&gt;           resources inventory (default: "artifacts/inventory.json")
  --no-inventory-fetch         do not fetch the inventory
  --download                   download the assets, i.e S3 Object
  -o, --outputDir &lt;file&gt;       output directory (default: "")
  --outputFile &lt;file&gt;          output filename (default: "resources")
  --outputEnv &lt;file&gt;           default.env environment variables (default: "default.template.env")
  -m, --mapping &lt;file&gt;         mapping file (default: "mapping.json")
  --no-prompt                  no prompt for saving
  -p, --provider &lt;value&gt;       Filter by provider, multiple values allowed
  -h, --help                   display help for command
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

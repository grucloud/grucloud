// docs/Providers/Google/resources/storage/Object.md
var frontmatter = {
	"id": "Object",
	"title": "Object"
};
var toc = { "children": [{
	"value": "Examples",
	"id": "examples",
	"level": 2,
	"children": [
		{
			"value": "Simple Object",
			"id": "simple-object",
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
			"value": "Example Code",
			"id": "example-code",
			"level": 3,
			"children": []
		}
	]
}, {
	"value": "Depends On",
	"id": "depends-on",
	"level": 2,
	"children": []
}] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="object">Object</h1>
<p>Provides an Object storage.</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-object">Simple Object</h3>
<pre><code class="language-js hljs" data-code="provider.storage.makeBucket({
  name: &quot;myuniquebucketname&quot;,
  properties: () => ({ storageClass: &quot;STANDARD&quot; }),
});

provider.storage.makeObject({
  name: &quot;myname&quot;,
  dependencies: { bucket: &quot;myuniquebucketname&quot; },
  properties: () => ({
    path: &quot;/&quot;,
    contentType: &quot;text/plain&quot;,
    source: path.join(process.cwd(), &quot;testFile.txt&quot;),
  }),
});
" style="position: relative;">provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myuniquebucketname"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">storageClass</span>: <span class="hljs-string">"STANDARD"</span> }),
});

provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeObject</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myname"</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">bucket</span>: <span class="hljs-string">"myuniquebucketname"</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">path</span>: <span class="hljs-string">"/"</span>,
    <span class="hljs-attr">contentType</span>: <span class="hljs-string">"text/plain"</span>,
    <span class="hljs-attr">source</span>: path.<span class="hljs-title function_">join</span>(process.<span class="hljs-title function_">cwd</span>(), <span class="hljs-string">"testFile.txt"</span>),
  }),
});
</code></pre>
<h3 id="properties">Properties</h3>
<p>See <a href="https://cloud.google.com/storage/docs/json_api/v1/objects/insert#request-body">Object create properties</a></p>
<h3 id="example-code">Example Code</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/simple">basic example</a></li>
</ul>
<h2 id="depends-on">Depends On</h2>
<ul>
<li><a href="./Bucket.md">GcpBucket</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

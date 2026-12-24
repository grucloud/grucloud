// docs/Providers/Google/resources/storage/Bucket.md
var frontmatter = {
	"id": "Bucket",
	"title": "Bucket"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Simple Bucket",
			"id": "simple-bucket",
			"level": 3,
			"children": []
		}, {
			"value": "Static Website Bucket",
			"id": "static-website-bucket",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Example Code",
		"id": "example-code",
		"level": 2,
		"children": []
	},
	{
		"value": "Properties",
		"id": "properties",
		"level": 2,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="bucket">Bucket</h1>
<p>Provides a <a href="https://console.cloud.google.com/storage/browser/">bucket storage</a> for a project.</p>
<h2 id="examples">Examples</h2>
<h3 id="simple-bucket">Simple Bucket</h3>
<pre><code class="language-js hljs" data-code="provider.storage.makeBucket({
  name: &quot;myuniquebucketname&quot;,
  properties: () => ({ storageClass: &quot;STANDARD&quot; }),
});
" style="position: relative;">provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myuniquebucketname"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">storageClass</span>: <span class="hljs-string">"STANDARD"</span> }),
});
</code></pre>
<h3 id="static-website-bucket">Static Website Bucket</h3>
<pre><code class="language-js hljs" data-code="provider.storage.makeBucket({
  name: &quot;demo.yourwebsite.com&quot;,
  properties: () => ({
    iamConfiguration: {
      uniformBucketLevelAccess: {
        enabled: true,
      },
    },
    iam: {
      bindings: [
        {
          role: &quot;roles/storage.objectViewer&quot;,
          members: [&quot;allUsers&quot;],
        },
      ],
    },
    website: { mainPageSuffix: &quot;index.html&quot;, notFoundPage: &quot;404.html&quot; },
  }),
});
" style="position: relative;">provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"demo.yourwebsite.com"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">iamConfiguration</span>: {
      <span class="hljs-attr">uniformBucketLevelAccess</span>: {
        <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
      },
    },
    <span class="hljs-attr">iam</span>: {
      <span class="hljs-attr">bindings</span>: [
        {
          <span class="hljs-attr">role</span>: <span class="hljs-string">"roles/storage.objectViewer"</span>,
          <span class="hljs-attr">members</span>: [<span class="hljs-string">"allUsers"</span>],
        },
      ],
    },
    <span class="hljs-attr">website</span>: { <span class="hljs-attr">mainPageSuffix</span>: <span class="hljs-string">"index.html"</span>, <span class="hljs-attr">notFoundPage</span>: <span class="hljs-string">"404.html"</span> },
  }),
});
</code></pre>
<h2 id="example-code">Example Code</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/simple">basic example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https">https static website</a></li>
</ul>
<h2 id="properties">Properties</h2>
<p>See <a href="https://cloud.google.com/storage/docs/json_api/v1/buckets/insert#request-body">Bucket create properties</a></p>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="./Object.md">GcpObject</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

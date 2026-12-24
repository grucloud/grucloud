// docs/Providers/Google/resources/compute/BackendBucket.md
var frontmatter = {
	"id": "BackendBucket",
	"title": "Backend Bucket"
};
var toc = { "children": [
	{
		"value": "Code",
		"id": "code",
		"level": 3,
		"children": []
	},
	{
		"value": "Examples",
		"id": "examples",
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
		"value": "Depends On",
		"id": "depends-on",
		"level": 3,
		"children": []
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	},
	{
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="backend-bucket">Backend Bucket</h1>
<p>Provides a <a href="https://console.cloud.google.com/net-services/loadbalancing/backends/list">backend bucket</a>.</p>
<h3 id="code">Code</h3>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;myfancybucketname&quot;;

provider.storage.makeBucket({
  name: bucketName,
});

provider.compute.makeBackendBucket({
  name: &quot;backend-bucket&quot;,
  properties: () => ({
    bucketName,
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"myfancybucketname"</span>;

provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: bucketName,
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeBackendBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"backend-bucket"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    bucketName,
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https">Https Website</a></li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/storage/website-https/artifacts/diagram-target.svg" alt="website-https/artifacts/diagram-target.svg"></p>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/backendBuckets/insert">all properties</a></li>
</ul>
<h3 id="depends-on">Depends On</h3>
<ul>
<li><a href="../storage/Bucket.md">Bucket</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./UrlMap.md">UrlMap</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all Backend Buckets with the <strong>BackendBucket</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t BackendBucket
" style="position: relative;">gc l -t BackendBucket
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 BackendBucket from google                                                    │
├────────────────┬────────────────────────────────────────────────────────┬──────┤
│ Name           │ Data                                                   │ Our  │
├────────────────┼────────────────────────────────────────────────────────┼──────┤
│ backend-bucket │ id: 8720064536531564011                                │ Yes  │
│                │ creationTimestamp: 2021-06-30T03:44:20.676-07:00       │      │
│                │ name: backend-bucket                                   │      │
│                │ description: Managed By GruCloud                       │      │
│                │ selfLink: https://www.googleapis.com/compute/v1/proje… │      │
│                │ bucketName: grucloud.org                               │      │
│                │ enableCdn: false                                       │      │
│                │ kind: compute#backendBucket                            │      │
│                │                                                        │      │
└────────────────┴────────────────────────────────────────────────────────┴──────┘

List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ BackendBucket      │ backend-bucket                                           │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command &quot;gc l -t BackendBucket&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 1/1
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 BackendBucket from google                                                    │
├────────────────┬────────────────────────────────────────────────────────┬──────┤
│ Name           │ Data                                                   │ Our  │
├────────────────┼────────────────────────────────────────────────────────┼──────┤
│ backend-bucket │ id: 8720064536531564011                                │ Yes  │
│                │ creationTimestamp: 2021-06-30T03:44:20.676-07:00       │      │
│                │ name: backend-bucket                                   │      │
│                │ description: Managed By GruCloud                       │      │
│                │ selfLink: https://www.googleapis.com/compute/v1/proje… │      │
│                │ bucketName: grucloud.org                               │      │
│                │ enableCdn: false                                       │      │
│                │ kind: compute#backendBucket                            │      │
│                │                                                        │      │
└────────────────┴────────────────────────────────────────────────────────┴──────┘

List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ BackendBucket      │ backend-bucket                                           │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 1 type, 1 provider
Command "gc l -t BackendBucket" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

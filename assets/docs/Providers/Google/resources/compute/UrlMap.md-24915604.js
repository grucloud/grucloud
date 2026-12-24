// docs/Providers/Google/resources/compute/UrlMap.md
var frontmatter = {
	"id": "UrlMap",
	"title": "Url Map"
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
		"value": "Dependencies",
		"id": "dependencies",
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
var contentHtml = `<h1 id="url-map">Url Map</h1>
<p>Provides a <a href="https://console.cloud.google.com/net-services/loadbalancing/loadBalancers/list">URL Map</a> used by the HTTPS load balancer</p>
<h3 id="code">Code</h3>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;mybucketname&quot;;

provider.storage.makeBucket({
  name: bucketName,
});

provider.compute.makeBackendBucket({
  name: &quot;backend-bucket&quot;,
  properties: () => ({
    bucketName,
  }),
});

const urlMap = provider.compute.makeUrlMap({
  name: &quot;url-map&quot;,
  dependencies: { service: &quot;backend-bucket&quot; },
});
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"mybucketname"</span>;

provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: bucketName,
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeBackendBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"backend-bucket"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    bucketName,
  }),
});

<span class="hljs-keyword">const</span> urlMap = provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeUrlMap</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"url-map"</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">service</span>: <span class="hljs-string">"backend-bucket"</span> },
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https">Https Website</a></li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/storage/website-https/artifacts/diagram-target.svg" alt="website-https/artifacts/diagram-target.svg"></p>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/urlMaps/insert">all properties</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./BackendBucket.md">BackendBucket</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./HttpsTargetProxy.md">HttpsTargetProxy</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all Url Maps with the <strong>UrlMap</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t UrlMap
" style="position: relative;">gc l -t UrlMap
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 UrlMap from google                                                           │
├──────────┬──────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                         │ Our  │
├──────────┼──────────────────────────────────────────────────────────────┼──────┤
│ url-map  │ id: 1187115894224057828                                      │ Yes  │
│          │ creationTimestamp: 2021-06-30T03:44:27.793-07:00             │      │
│          │ name: url-map                                                │      │
│          │ description: Managed By GruCloud                             │      │
│          │ selfLink: https://www.googleapis.com/compute/v1/projects/gr… │      │
│          │ defaultService: https://www.googleapis.com/compute/v1/proje… │      │
│          │ fingerprint: AFWyLkZ6QVA=                                    │      │
│          │ kind: compute#urlMap                                         │      │
│          │                                                              │      │
└──────────┴──────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ UrlMap             │ url-map                                                  │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 2 types, 1 provider
Command &quot;gc l -t UrlMap&quot; executed in 3s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 2/2
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 UrlMap from google                                                           │
├──────────┬──────────────────────────────────────────────────────────────┬──────┤
│ Name     │ Data                                                         │ Our  │
├──────────┼──────────────────────────────────────────────────────────────┼──────┤
│ url-map  │ id: 1187115894224057828                                      │ Yes  │
│          │ creationTimestamp: 2021-06-30T03:44:27.793-07:00             │      │
│          │ name: url-map                                                │      │
│          │ description: Managed By GruCloud                             │      │
│          │ selfLink: https://www.googleapis.com/compute/v1/projects/gr… │      │
│          │ defaultService: https://www.googleapis.com/compute/v1/proje… │      │
│          │ fingerprint: AFWyLkZ6QVA=                                    │      │
│          │ kind: compute#urlMap                                         │      │
│          │                                                              │      │
└──────────┴──────────────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ UrlMap             │ url-map                                                  │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 2 types, 1 provider
Command "gc l -t UrlMap" executed in 3s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Google/resources/compute/HttpsTargetProxy.md
var frontmatter = {
	"id": "HttpsTargetProxy",
	"title": "Https Target Proxy"
};
var toc = { "children": [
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
		"level": 2,
		"children": []
	},
	{
		"value": "Used by",
		"id": "used-by",
		"level": 2,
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
var contentHtml = `<h1 id="https-target-proxy">Https Target Proxy</h1>
<p>Provides a <a href="https://console.cloud.google.com/net-services/loadbalancing/advanced/targetProxies/list">Https Target Proxy</a> required by an HTTPS load balancer.</p>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;mybucketname&quot;;

provider.compute.makeSslCertificate({
  name: &quot;ssl-certificate&quot;,
  properties: () => ({
    managed: {
      domains: [domain],
    },
  }),
});

provider.storage.makeBucket({
  name: bucketName,
});

provider.compute.makeBackendBucket({
  name: &quot;backend-bucket&quot;,
  properties: () => ({
    bucketName,
  }),
});

provider.compute.makeUrlMap({
  name: &quot;url-map&quot;,
  dependencies: { service: &quot;backend-bucket&quot; },
  properties: () => ({}),
});

provider.compute.makeHttpsTargetProxy({
  name: &quot;https-target-proxy&quot;,
  dependencies: { sslCertificate: &quot;ssl-certificate&quot;, urlMap: &quot;url-map&quot; },
  properties: () => ({}),
});
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"mybucketname"</span>;

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeSslCertificate</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"ssl-certificate"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">managed</span>: {
      <span class="hljs-attr">domains</span>: [domain],
    },
  }),
});

provider.<span class="hljs-property">storage</span>.<span class="hljs-title function_">makeBucket</span>({
  <span class="hljs-attr">name</span>: bucketName,
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeBackendBucket</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"backend-bucket"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    bucketName,
  }),
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeUrlMap</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"url-map"</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">service</span>: <span class="hljs-string">"backend-bucket"</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({}),
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeHttpsTargetProxy</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"https-target-proxy"</span>,
  <span class="hljs-attr">dependencies</span>: { <span class="hljs-attr">sslCertificate</span>: <span class="hljs-string">"ssl-certificate"</span>, <span class="hljs-attr">urlMap</span>: <span class="hljs-string">"url-map"</span> },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({}),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https">Https Website</a></li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/storage/website-https/artifacts/diagram-target.svg" alt="website-https/artifacts/diagram-target.svg"></p>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/targetHttpsProxies/insert">all properties</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./SslCertificate.md">SslCertificate</a></li>
<li><a href="./UrlMap.md">UrlMap</a></li>
</ul>
<h2 id="used-by">Used by</h2>
<ul>
<li><a href="./GlobalForwardingRule.md">GlobalForwardingRule</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all Https Target Proxies with the <strong>HttpsTargetProxy</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t HttpsTargetProxy
" style="position: relative;">gc l -t HttpsTargetProxy
</code></pre>
<pre><code class="language-txt hljs" data-code="Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 HttpsTargetProxy from google                                                 │
├────────────────────┬────────────────────────────────────────────────────┬──────┤
│ Name               │ Data                                               │ Our  │
├────────────────────┼────────────────────────────────────────────────────┼──────┤
│ https-target-proxy │ id: 6271089959767242210                            │ Yes  │
│                    │ creationTimestamp: 2021-06-30T03:44:29.553-07:00   │      │
│                    │ name: https-target-proxy                           │      │
│                    │ description: Managed By GruCloud                   │      │
│                    │ selfLink: https://www.googleapis.com/compute/v1/p… │      │
│                    │ urlMap: https://www.googleapis.com/compute/v1/pro… │      │
│                    │ sslCertificates:                                   │      │
│                    │   - &quot;https://www.googleapis.com/compute/v1/projec… │      │
│                    │ fingerprint: _7WjZisemFI=                          │      │
│                    │ kind: compute#targetHttpsProxy                     │      │
│                    │                                                    │      │
└────────────────────┴────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ HttpsTargetProxy   │ https-target-proxy                                       │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 4 types, 1 provider
Command &quot;gc l -t HttpsTargetProxy&quot; executed in 4s
" style="position: relative;">Listing resources on 1 provider: google
✓ google
  ✓ Initialising
  ✓ Listing 4/4
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 HttpsTargetProxy from google                                                 │
├────────────────────┬────────────────────────────────────────────────────┬──────┤
│ Name               │ Data                                               │ Our  │
├────────────────────┼────────────────────────────────────────────────────┼──────┤
│ https-target-proxy │ id: 6271089959767242210                            │ Yes  │
│                    │ creationTimestamp: 2021-06-30T03:44:29.553-07:00   │      │
│                    │ name: https-target-proxy                           │      │
│                    │ description: Managed By GruCloud                   │      │
│                    │ selfLink: https://www.googleapis.com/compute/v1/p… │      │
│                    │ urlMap: https://www.googleapis.com/compute/v1/pro… │      │
│                    │ sslCertificates:                                   │      │
│                    │   - "https://www.googleapis.com/compute/v1/projec… │      │
│                    │ fingerprint: _7WjZisemFI=                          │      │
│                    │ kind: compute#targetHttpsProxy                     │      │
│                    │                                                    │      │
└────────────────────┴────────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ HttpsTargetProxy   │ https-target-proxy                                       │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 4 types, 1 provider
Command "gc l -t HttpsTargetProxy" executed in 4s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

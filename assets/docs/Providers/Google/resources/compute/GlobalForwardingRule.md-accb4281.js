// docs/Providers/Google/resources/compute/GlobalForwardingRule.md
var frontmatter = {
	"id": "GlobalForwardingRule",
	"title": "Global Forwarding Rule"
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
		"value": "List",
		"id": "list",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="global-forwarding-rule">Global Forwarding Rule</h1>
<p>Provides <a href="https://console.cloud.google.com/net-services/loadbalancing/frontends/list">global forwarding rule</a> needed by the HTTPS load balancer</p>
<pre><code class="language-js hljs" data-code="const bucketName = &quot;mybucketname&quot;;

provider.compute.makeSslCertificate({
  name: &quot;ssl-certificate&quot;,
  properties: () => ({
    managed: {
      domains: [&quot;mydomain.com&quot;],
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
  dependencies: () => ({ service: &quot;backend-bucket&quot; }),
});

provider.compute.makeHttpsTargetProxy({
  name: &quot;https-target-proxy&quot;,
  dependencies: () => ({
    sslCertificate: &quot;ssl-certificate&quot;,
    urlMap: &quot;url-map&quot;,
  }),
});

provider.compute.makeGlobalForwardingRule({
  name: &quot;global-forwarding-rule&quot;,
  dependencies: () => ({ httpsTargetProxy: &quot;https-target-proxy&quot; }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> bucketName = <span class="hljs-string">"mybucketname"</span>;

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeSslCertificate</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"ssl-certificate"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">managed</span>: {
      <span class="hljs-attr">domains</span>: [<span class="hljs-string">"mydomain.com"</span>],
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
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">service</span>: <span class="hljs-string">"backend-bucket"</span> }),
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeHttpsTargetProxy</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"https-target-proxy"</span>,
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">sslCertificate</span>: <span class="hljs-string">"ssl-certificate"</span>,
    <span class="hljs-attr">urlMap</span>: <span class="hljs-string">"url-map"</span>,
  }),
});

provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeGlobalForwardingRule</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"global-forwarding-rule"</span>,
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">httpsTargetProxy</span>: <span class="hljs-string">"https-target-proxy"</span> }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/storage/website-https">Https Website</a></li>
</ul>
<p><img src="https://raw.githubusercontent.com/grucloud/grucloud/main/examples/google/storage/website-https/artifacts/diagram-target.svg" alt="website-https/artifacts/diagram-target.svg"></p>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/globalForwardingRules/insert">all properties</a></li>
</ul>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="./HttpsTargetProxy.md">HttpsTargetProxy</a></li>
</ul>
<h2 id="list">List</h2>
<p>List all Global Forwarding Rules with the <strong>GlobalForwardingRule</strong> type</p>
<pre><code class="language-sh hljs" data-code="gc l -t GlobalForwardingRule
" style="position: relative;">gc l -t GlobalForwardingRule
</code></pre>
<pre><code class="language-txt hljs" data-code="✓ google
  ✓ Initialising
  ✓ Listing 5/5
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalForwardingRule from google                                             │
├────────────────────────┬────────────────────────────────────────────────┬──────┤
│ Name                   │ Data                                           │ Our  │
├────────────────────────┼────────────────────────────────────────────────┼──────┤
│ global-forwarding-rule │ id: 953550543260874208                         │ Yes  │
│                        │ creationTimestamp: 2021-06-30T03:44:31.211-07… │      │
│                        │ name: global-forwarding-rule                   │      │
│                        │ description: Managed By GruCloud               │      │
│                        │ IPAddress: 34.149.122.91                       │      │
│                        │ IPProtocol: TCP                                │      │
│                        │ portRange: 443-443                             │      │
│                        │ target: https://www.googleapis.com/compute/v1… │      │
│                        │ selfLink: https://www.googleapis.com/compute/… │      │
│                        │ loadBalancingScheme: EXTERNAL                  │      │
│                        │ networkTier: PREMIUM                           │      │
│                        │ labelFingerprint: 42WmSpB8rSM=                 │      │
│                        │ fingerprint: 3GGsVKhNuO4=                      │      │
│                        │ kind: compute#forwardingRule                   │      │
│                        │                                                │      │
└────────────────────────┴────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ GlobalForwardingR… │ global-forwarding-rule                                   │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command &quot;gc l -t GlobalForwardingRule&quot; executed in 4s
" style="position: relative;">✓ google
  ✓ Initialising
  ✓ Listing 5/5
┌────────────────────────────────────────────────────────────────────────────────┐
│ 1 GlobalForwardingRule from google                                             │
├────────────────────────┬────────────────────────────────────────────────┬──────┤
│ Name                   │ Data                                           │ Our  │
├────────────────────────┼────────────────────────────────────────────────┼──────┤
│ global-forwarding-rule │ id: 953550543260874208                         │ Yes  │
│                        │ creationTimestamp: 2021-06-30T03:44:31.211-07… │      │
│                        │ name: global-forwarding-rule                   │      │
│                        │ description: Managed By GruCloud               │      │
│                        │ IPAddress: 34.149.122.91                       │      │
│                        │ IPProtocol: TCP                                │      │
│                        │ portRange: 443-443                             │      │
│                        │ target: https://www.googleapis.com/compute/v1… │      │
│                        │ selfLink: https://www.googleapis.com/compute/… │      │
│                        │ loadBalancingScheme: EXTERNAL                  │      │
│                        │ networkTier: PREMIUM                           │      │
│                        │ labelFingerprint: 42WmSpB8rSM=                 │      │
│                        │ fingerprint: 3GGsVKhNuO4=                      │      │
│                        │ kind: compute#forwardingRule                   │      │
│                        │                                                │      │
└────────────────────────┴────────────────────────────────────────────────┴──────┘


List Summary:
Provider: google
┌───────────────────────────────────────────────────────────────────────────────┐
│ google                                                                        │
├────────────────────┬──────────────────────────────────────────────────────────┤
│ GlobalForwardingR… │ global-forwarding-rule                                   │
└────────────────────┴──────────────────────────────────────────────────────────┘
1 resource, 5 types, 1 provider
Command "gc l -t GlobalForwardingRule" executed in 4s
</code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

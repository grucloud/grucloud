// docs/Providers/Google/resources/compute/Firewall.md
var frontmatter = {
	"id": "Firewall",
	"title": "Firewall"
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
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="firewall">Firewall</h1>
<p>Manages a <a href="https://cloud.google.com/vpc/docs/firewalls">Firewall</a></p>
<p>Allow ingress traffic from anywhere to SSH and HTTP/HTTPS:</p>
<pre><code class="language-js hljs" data-code="provider.compute.makeFirewall({
  name: \`firewall-22-80-433-\${stage}\`,
  properties: () => ({
    allowed: [
      {
        IPProtocol: &quot;tcp&quot;,
        ports: [&quot;22&quot;, &quot;80&quot;, &quot;433&quot;],
      },
    ],
  }),
});
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeFirewall</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`firewall-22-80-433-<span class="hljs-subst">\${stage}</span>\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">allowed</span>: [
      {
        <span class="hljs-title class_">IPProtocol</span>: <span class="hljs-string">"tcp"</span>,
        <span class="hljs-attr">ports</span>: [<span class="hljs-string">"22"</span>, <span class="hljs-string">"80"</span>, <span class="hljs-string">"433"</span>],
      },
    ],
  }),
});
</code></pre>
<p>Allow ping from anywhere:</p>
<pre><code class="language-js hljs" data-code="provider.compute.makeFirewall({
  name: \`firewall-icmp-\${stage}\`,
  properties: () => ({
    allowed: [
      {
        IPProtocol: &quot;icmp&quot;,
      },
    ],
  }),
});
" style="position: relative;">provider.<span class="hljs-property">compute</span>.<span class="hljs-title function_">makeFirewall</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`firewall-icmp-<span class="hljs-subst">\${stage}</span>\`</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">allowed</span>: [
      {
        <span class="hljs-title class_">IPProtocol</span>: <span class="hljs-string">"icmp"</span>,
      },
    ],
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm">basic example</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/google/vm-network">full example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://cloud.google.com/compute/docs/reference/rest/v1/firewalls/insert">all properties</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./Network.md">Network</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/AWS/resources/Route53Domains/Domain.md
var frontmatter = {
	"id": "Domain",
	"title": "Domains"
};
var toc = { "children": [
	{
		"value": "Example",
		"id": "example",
		"level": 2,
		"children": []
	},
	{
		"value": "Source Code Examples",
		"id": "source-code-examples",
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
var contentHtml = `<h1 id="domains">Domains</h1>
<p>Provides a Route53 Domain.</p>
<h2 id="example">Example</h2>
<p>By using a <em>route53 domain</em> as a dependency to an <em>hostedZone</em>, the nameservers returns by the hosted zone will be used to update the route53 domain's nameserver.</p>
<pre><code class="language-js hljs" data-code="const domainName = &quot;mydomain.com&quot;;

exports.createResources = () => [
  {
    type: &quot;HostedZone&quot;,
    group: &quot;Route53&quot;,
    name: \`\${domainName}.\`,
    dependencies: () => ({
      domain: domainName,
    }),
  },
  {
    type: &quot;Domain&quot;,
    group: &quot;Route53Domains&quot;,
    name: domainName,
    readOnly: true,
  },
];
" style="position: relative;"><span class="hljs-keyword">const</span> domainName = <span class="hljs-string">"mydomain.com"</span>;

<span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HostedZone"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">\`<span class="hljs-subst">\${domainName}</span>.\`</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">domain</span>: domainName,
    }),
  },
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Domain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Route53Domains"</span>,
    <span class="hljs-attr">name</span>: domainName,
    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
  },
];
</code></pre>
<h2 id="source-code-examples">Source Code Examples</h2>
<ul>
<li><a href="https://github.com/grucloud/grucloud/tree/main/examples/aws/CloudFront/website-https">https static website </a></li>
</ul>
<h2 id="used-by">Used By</h2>
<ul>
<li><a href="../Route53/HostedZone.md">HostedZone</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

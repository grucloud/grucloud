// docs/Providers/Azure/resources/Network/SecurityGroup.md
var frontmatter = {
	"id": "SecurityGroup",
	"title": "Security Group"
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
	},
	{
		"value": "Used By",
		"id": "used-by",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="security-group">Security Group</h1>
<p>Provides a Security Group:</p>
<pre><code class="language-js hljs" data-code="const sg = provider.makeSecurityGroup({
  name: \`security-group\`,
  dependencies: { resourceGroup },
  properties: () => ({
    properties: {
      securityRules: [
        {
          name: &quot;SSH&quot;,
          properties: {
            access: &quot;Allow&quot;,
            direction: &quot;Inbound&quot;,
            protocol: &quot;Tcp&quot;,
            destinationPortRange: &quot;22&quot;,
            destinationAddressPrefix: &quot;*&quot;,
            sourcePortRange: &quot;*&quot;,
            sourceAddressPrefix: &quot;*&quot;,
            priority: 1000,
          },
        },
        {
          name: &quot;ICMP&quot;,
          properties: {
            access: &quot;Allow&quot;,
            direction: &quot;Inbound&quot;,
            protocol: &quot;Icmp&quot;,
            destinationAddressPrefix: &quot;*&quot;,
            destinationPortRange: &quot;*&quot;,
            sourceAddressPrefix: &quot;*&quot;,
            sourcePortRange: &quot;*&quot;,
            priority: 1001,
          },
        },
      ],
    },
  }),
});
" style="position: relative;"><span class="hljs-keyword">const</span> sg = provider.<span class="hljs-title function_">makeSecurityGroup</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">\`security-group\`</span>,
  <span class="hljs-attr">dependencies</span>: { resourceGroup },
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">securityRules</span>: [
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"SSH"</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">access</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-attr">direction</span>: <span class="hljs-string">"Inbound"</span>,
            <span class="hljs-attr">protocol</span>: <span class="hljs-string">"Tcp"</span>,
            <span class="hljs-attr">destinationPortRange</span>: <span class="hljs-string">"22"</span>,
            <span class="hljs-attr">destinationAddressPrefix</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">sourcePortRange</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">sourceAddressPrefix</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">priority</span>: <span class="hljs-number">1000</span>,
          },
        },
        {
          <span class="hljs-attr">name</span>: <span class="hljs-string">"ICMP"</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">access</span>: <span class="hljs-string">"Allow"</span>,
            <span class="hljs-attr">direction</span>: <span class="hljs-string">"Inbound"</span>,
            <span class="hljs-attr">protocol</span>: <span class="hljs-string">"Icmp"</span>,
            <span class="hljs-attr">destinationAddressPrefix</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">destinationPortRange</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">sourceAddressPrefix</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">sourcePortRange</span>: <span class="hljs-string">"*"</span>,
            <span class="hljs-attr">priority</span>: <span class="hljs-number">1001</span>,
          },
        },
      ],
    },
  }),
});
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/azure/Compute/vm/resources.js">basic example</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.microsoft.com/en-us/rest/api/virtualnetwork/networksecuritygroups/createorupdate#request-body">all properties</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h3 id="used-by">Used By</h3>
<ul>
<li><a href="./NetworkInterface.md">NetworkInterface</a></li>
</ul>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

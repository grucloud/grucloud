// docs/Providers/AWS/resources/EC2/VpnGatewayRoutePropagation.md
var frontmatter = {
	"id": "VpnGatewayRoutePropagation",
	"title": "Vpn Gateway Route Propagation"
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
		"value": "List",
		"id": "list",
		"level": 3,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="vpn-gateway-route-propagation">Vpn Gateway Route Propagation</h1>
<p>Provides a <a href="https://console.aws.amazon.com/vpc/home?#VpnGateways:">Vpn Gateway Route Propagation</a></p>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [];
" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [];
</code></pre>
<h3 id="examples">Examples</h3>
<ul>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/aws/EC2/site2site">site2site</a></li>
<li><a href="https://github.com/grucloud/grucloud/blob/main/examples/cross-cloud/vpn-aws-azure">vpn aws azure</a></li>
</ul>
<h3 id="properties">Properties</h3>
<ul>
<li><a href="https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/clients/client-ec2/interfaces/enablevgwroutepropagationcommandinput.html">EnableVgwRoutePropagationCommandInput</a></li>
</ul>
<h3 id="dependencies">Dependencies</h3>
<ul>
<li><a href="./RouteTable.md">EC2 Route Table</a></li>
<li><a href="./VpnGateway.md">EC2 Vpn Gateway</a></li>
</ul>
<h3 id="list">List</h3>
<pre><code class="language-sh hljs" data-code="gc l -t EC2::VpnGatewayRoutePropagation
" style="position: relative;">gc l -t EC2::VpnGatewayRoutePropagation
</code></pre>
<pre><code class="language-txt hljs" data-code="" style="position: relative;"></code></pre>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

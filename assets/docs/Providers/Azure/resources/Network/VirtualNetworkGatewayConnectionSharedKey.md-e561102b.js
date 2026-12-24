// docs/Providers/Azure/resources/Network/VirtualNetworkGatewayConnectionSharedKey.md
var frontmatter = {
	"id": "VirtualNetworkGatewayConnectionSharedKey",
	"title": "VirtualNetworkGatewayConnectionSharedKey"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "SetVirtualNetworkGatewayConnectionSharedKey",
			"id": "set-virtual-network-gateway-connection-shared-key",
			"level": 3,
			"children": []
		}]
	},
	{
		"value": "Dependencies",
		"id": "dependencies",
		"level": 2,
		"children": []
	},
	{
		"value": "Swagger Schema",
		"id": "swagger-schema",
		"level": 2,
		"children": []
	},
	{
		"value": "Misc",
		"id": "misc",
		"level": 2,
		"children": []
	}
] };
var breadcrumbs = [];
var paginationNav = void 0;
var contentHtml = `<h1 id="virtual-network-gateway-connection-shared-key">VirtualNetworkGatewayConnectionSharedKey</h1>
<p>Provides a <strong>VirtualNetworkGatewayConnectionSharedKey</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="set-virtual-network-gateway-connection-shared-key">SetVirtualNetworkGatewayConnectionSharedKey</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetworkGatewayConnectionSharedKey&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetworkGatewayConnectionSharedKey&quot;,
    properties: () => ({ value: &quot;AzureAbc123&quot; }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetworkGatewayConnection: &quot;myVirtualNetworkGatewayConnection&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetworkGatewayConnectionSharedKey"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkGatewayConnectionSharedKey"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">value</span>: <span class="hljs-string">"AzureAbc123"</span> }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetworkGatewayConnection</span>: <span class="hljs-string">"myVirtualNetworkGatewayConnection"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualNetworkGatewayConnection.md">VirtualNetworkGatewayConnection</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    value: {
      type: 'string',
      description: 'The virtual network connection shared key value.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  required: [ 'value' ],
  description: 'Response for GetConnectionSharedKey API service call.'
}
" style="position: relative;">{
  properties: {
    value: {
      type: 'string',
      description: 'The virtual network connection shared key value.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  required: [ 'value' ],
  description: 'Response for GetConnectionSharedKey API service call.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualNetworkGateway.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

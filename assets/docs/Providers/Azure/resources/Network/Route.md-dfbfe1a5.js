// docs/Providers/Azure/resources/Network/Route.md
var frontmatter = {
	"id": "Route",
	"title": "Route"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create route",
			"id": "create-route",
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
var contentHtml = `<h1 id="route">Route</h1>
<p>Provides a <strong>Route</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-route">Create route</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Route&quot;,
    group: &quot;Network&quot;,
    name: &quot;myRoute&quot;,
    properties: () => ({
      properties: {
        addressPrefix: &quot;10.0.3.0/24&quot;,
        nextHopType: &quot;VirtualNetworkGateway&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      routeTable: &quot;myRouteTable&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Route"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoute"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.0.3.0/24"</span>,
        <span class="hljs-attr">nextHopType</span>: <span class="hljs-string">"VirtualNetworkGateway"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"myRouteTable"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the route.',
      properties: {
        addressPrefix: {
          type: 'string',
          description: 'The destination CIDR to which the route applies.'
        },
        nextHopType: {
          description: 'The type of Azure hop the packet should be sent to.',
          type: 'string',
          enum: [
            'VirtualNetworkGateway',
            'VnetLocal',
            'Internet',
            'VirtualAppliance',
            'None'
          ],
          'x-ms-enum': { name: 'RouteNextHopType', modelAsString: true }
        },
        nextHopIpAddress: {
          type: 'string',
          description: 'The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the route resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        hasBgpOverride: {
          type: 'boolean',
          description: 'A value indicating whether this route overrides overlapping BGP routes regardless of LPM.'
        }
      },
      required: [ 'nextHopType' ]
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', description: 'The type of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Route resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the route.',
      properties: {
        addressPrefix: {
          type: 'string',
          description: 'The destination CIDR to which the route applies.'
        },
        nextHopType: {
          description: 'The type of Azure hop the packet should be sent to.',
          type: 'string',
          enum: [
            'VirtualNetworkGateway',
            'VnetLocal',
            'Internet',
            'VirtualAppliance',
            'None'
          ],
          'x-ms-enum': { name: 'RouteNextHopType', modelAsString: true }
        },
        nextHopIpAddress: {
          type: 'string',
          description: 'The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the route resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        hasBgpOverride: {
          type: 'boolean',
          description: 'A value indicating whether this route overrides overlapping BGP routes regardless of LPM.'
        }
      },
      required: [ 'nextHopType' ]
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: { type: 'string', description: 'The type of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Route resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/routeTable.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

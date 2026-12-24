// docs/Providers/Azure/resources/Network/VirtualHubRouteTableV2.md
var frontmatter = {
	"id": "VirtualHubRouteTableV2",
	"title": "VirtualHubRouteTableV2"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualHubRouteTableV2Put",
			"id": "virtual-hub-route-table-v2-put",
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
var contentHtml = `<h1 id="virtual-hub-route-table-v2">VirtualHubRouteTableV2</h1>
<p>Provides a <strong>VirtualHubRouteTableV2</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-hub-route-table-v2-put">VirtualHubRouteTableV2Put</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualHubRouteTableV2&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualHubRouteTableV2&quot;,
    properties: () => ({
      properties: {
        routes: [
          {
            destinationType: &quot;CIDR&quot;,
            destinations: [&quot;20.10.0.0/16&quot;, &quot;20.20.0.0/16&quot;],
            nextHopType: &quot;IPAddress&quot;,
            nextHops: [&quot;10.0.0.68&quot;],
          },
          {
            destinationType: &quot;CIDR&quot;,
            destinations: [&quot;0.0.0.0/0&quot;],
            nextHopType: &quot;IPAddress&quot;,
            nextHops: [&quot;10.0.0.68&quot;],
          },
        ],
        attachedConnections: [&quot;All_Vnets&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualHub: &quot;myVirtualHub&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualHubRouteTableV2"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualHubRouteTableV2"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">routes</span>: [
          {
            <span class="hljs-attr">destinationType</span>: <span class="hljs-string">"CIDR"</span>,
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"20.10.0.0/16"</span>, <span class="hljs-string">"20.20.0.0/16"</span>],
            <span class="hljs-attr">nextHopType</span>: <span class="hljs-string">"IPAddress"</span>,
            <span class="hljs-attr">nextHops</span>: [<span class="hljs-string">"10.0.0.68"</span>],
          },
          {
            <span class="hljs-attr">destinationType</span>: <span class="hljs-string">"CIDR"</span>,
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"0.0.0.0/0"</span>],
            <span class="hljs-attr">nextHopType</span>: <span class="hljs-string">"IPAddress"</span>,
            <span class="hljs-attr">nextHops</span>: [<span class="hljs-string">"10.0.0.68"</span>],
          },
        ],
        <span class="hljs-attr">attachedConnections</span>: [<span class="hljs-string">"All_Vnets"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual hub route table v2.',
      properties: {
        routes: {
          type: 'array',
          description: 'List of all routes.',
          items: {
            properties: {
              destinationType: {
                type: 'string',
                description: 'The type of destinations.'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations.',
                items: { type: 'string' }
              },
              nextHopType: { type: 'string', description: 'The type of next hops.' },
              nextHops: {
                type: 'array',
                description: 'NextHops ip address.',
                items: { type: 'string' }
              }
            },
            description: 'VirtualHubRouteTableV2 route.'
          }
        },
        attachedConnections: {
          type: 'array',
          description: 'List of all connections attached to this route table v2.',
          items: { type: 'string' }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual hub route table v2 resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VirtualHubRouteTableV2 Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual hub route table v2.',
      properties: {
        routes: {
          type: 'array',
          description: 'List of all routes.',
          items: {
            properties: {
              destinationType: {
                type: 'string',
                description: 'The type of destinations.'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations.',
                items: { type: 'string' }
              },
              nextHopType: { type: 'string', description: 'The type of next hops.' },
              nextHops: {
                type: 'array',
                description: 'NextHops ip address.',
                items: { type: 'string' }
              }
            },
            description: 'VirtualHubRouteTableV2 route.'
          }
        },
        attachedConnections: {
          type: 'array',
          description: 'List of all connections attached to this route table v2.',
          items: { type: 'string' }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual hub route table v2 resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'VirtualHubRouteTableV2 Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

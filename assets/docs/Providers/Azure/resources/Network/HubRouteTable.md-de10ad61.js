// docs/Providers/Azure/resources/Network/HubRouteTable.md
var frontmatter = {
	"id": "HubRouteTable",
	"title": "HubRouteTable"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "RouteTablePut",
			"id": "route-table-put",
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
var contentHtml = `<h1 id="hub-route-table">HubRouteTable</h1>
<p>Provides a <strong>HubRouteTable</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="route-table-put">RouteTablePut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HubRouteTable&quot;,
    group: &quot;Network&quot;,
    name: &quot;myHubRouteTable&quot;,
    properties: () => ({
      properties: {
        routes: [
          {
            name: &quot;route1&quot;,
            destinationType: &quot;CIDR&quot;,
            destinations: [&quot;10.0.0.0/8&quot;, &quot;20.0.0.0/8&quot;, &quot;30.0.0.0/8&quot;],
            nextHopType: &quot;ResourceId&quot;,
            nextHop:
              &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azureFirewall1&quot;,
          },
        ],
        labels: [&quot;label1&quot;, &quot;label2&quot;],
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HubRouteTable"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myHubRouteTable"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">routes</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"route1"</span>,
            <span class="hljs-attr">destinationType</span>: <span class="hljs-string">"CIDR"</span>,
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"10.0.0.0/8"</span>, <span class="hljs-string">"20.0.0.0/8"</span>, <span class="hljs-string">"30.0.0.0/8"</span>],
            <span class="hljs-attr">nextHopType</span>: <span class="hljs-string">"ResourceId"</span>,
            <span class="hljs-attr">nextHop</span>:
              <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azureFirewall1"</span>,
          },
        ],
        <span class="hljs-attr">labels</span>: [<span class="hljs-string">"label1"</span>, <span class="hljs-string">"label2"</span>],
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
      description: 'Properties of the RouteTable resource.',
      properties: {
        routes: {
          type: 'array',
          description: 'List of all routes.',
          items: {
            required: [
              'name',
              'destinationType',
              'destinations',
              'nextHopType',
              'nextHop'
            ],
            properties: {
              name: {
                type: 'string',
                description: 'The name of the Route that is unique within a RouteTable. This name can be used to access this route.'
              },
              destinationType: {
                type: 'string',
                description: 'The type of destinations (eg: CIDR, ResourceId, Service).'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations.',
                items: { type: 'string' }
              },
              nextHopType: {
                type: 'string',
                description: 'The type of next hop (eg: ResourceId).'
              },
              nextHop: { type: 'string', description: 'NextHop resource ID.' }
            },
            description: 'RouteTable route.'
          }
        },
        labels: {
          type: 'array',
          description: 'List of labels associated with this route table.',
          items: { type: 'string' }
        },
        associatedConnections: {
          type: 'array',
          description: 'List of all connections associated with this route table.',
          readOnly: true,
          items: { type: 'string' }
        },
        propagatingConnections: {
          type: 'array',
          description: 'List of all connections that advertise to this route table.',
          readOnly: true,
          items: { type: 'string' }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the RouteTable resource.',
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
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'RouteTable resource in a virtual hub.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the RouteTable resource.',
      properties: {
        routes: {
          type: 'array',
          description: 'List of all routes.',
          items: {
            required: [
              'name',
              'destinationType',
              'destinations',
              'nextHopType',
              'nextHop'
            ],
            properties: {
              name: {
                type: 'string',
                description: 'The name of the Route that is unique within a RouteTable. This name can be used to access this route.'
              },
              destinationType: {
                type: 'string',
                description: 'The type of destinations (eg: CIDR, ResourceId, Service).'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations.',
                items: { type: 'string' }
              },
              nextHopType: {
                type: 'string',
                description: 'The type of next hop (eg: ResourceId).'
              },
              nextHop: { type: 'string', description: 'NextHop resource ID.' }
            },
            description: 'RouteTable route.'
          }
        },
        labels: {
          type: 'array',
          description: 'List of labels associated with this route table.',
          items: { type: 'string' }
        },
        associatedConnections: {
          type: 'array',
          description: 'List of all connections associated with this route table.',
          readOnly: true,
          items: { type: 'string' }
        },
        propagatingConnections: {
          type: 'array',
          description: 'List of all connections that advertise to this route table.',
          readOnly: true,
          items: { type: 'string' }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the RouteTable resource.',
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
    },
    type: { readOnly: true, type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'RouteTable resource in a virtual hub.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

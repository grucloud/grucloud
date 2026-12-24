// docs/Providers/Azure/resources/Network/RoutingIntent.md
var frontmatter = {
	"id": "RoutingIntent",
	"title": "RoutingIntent"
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
var contentHtml = `<h1 id="routing-intent">RoutingIntent</h1>
<p>Provides a <strong>RoutingIntent</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="route-table-put">RouteTablePut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;RoutingIntent&quot;,
    group: &quot;Network&quot;,
    name: &quot;myRoutingIntent&quot;,
    properties: () => ({
      properties: {
        routingPolicies: [
          {
            name: &quot;InternetTraffic&quot;,
            destinations: [&quot;Internet&quot;],
            nextHop:
              &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azfw1&quot;,
          },
          {
            name: &quot;PrivateTrafficPolicy&quot;,
            destinations: [&quot;PrivateTraffic&quot;],
            nextHop:
              &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azfw1&quot;,
          },
        ],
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"RoutingIntent"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myRoutingIntent"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">routingPolicies</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"InternetTraffic"</span>,
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"Internet"</span>],
            <span class="hljs-attr">nextHop</span>:
              <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azfw1"</span>,
          },
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"PrivateTrafficPolicy"</span>,
            <span class="hljs-attr">destinations</span>: [<span class="hljs-string">"PrivateTraffic"</span>],
            <span class="hljs-attr">nextHop</span>:
              <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/azureFirewalls/azfw1"</span>,
          },
        ],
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
      description: 'Properties of the RoutingIntent resource.',
      properties: {
        routingPolicies: {
          type: 'array',
          description: 'List of routing policies.',
          readOnly: false,
          items: {
            required: [ 'name', 'destinations', 'nextHop' ],
            properties: {
              name: {
                type: 'string',
                description: 'The unique name for the routing policy.'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations which this routing policy is applicable to (for example: Internet, PrivateTraffic).',
                items: { type: 'string' }
              },
              nextHop: {
                type: 'string',
                description: 'The next hop resource id on which this routing policy is applicable to.'
              }
            },
            description: 'The routing policy object used in a RoutingIntent resource.',
            type: 'object'
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the RoutingIntent resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      },
      type: 'object'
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
  description: 'The routing intent child resource of a Virtual hub.',
  type: 'object'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the RoutingIntent resource.',
      properties: {
        routingPolicies: {
          type: 'array',
          description: 'List of routing policies.',
          readOnly: false,
          items: {
            required: [ 'name', 'destinations', 'nextHop' ],
            properties: {
              name: {
                type: 'string',
                description: 'The unique name for the routing policy.'
              },
              destinations: {
                type: 'array',
                description: 'List of all destinations which this routing policy is applicable to (for example: Internet, PrivateTraffic).',
                items: { type: 'string' }
              },
              nextHop: {
                type: 'string',
                description: 'The next hop resource id on which this routing policy is applicable to.'
              }
            },
            description: 'The routing policy object used in a RoutingIntent resource.',
            type: 'object'
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the RoutingIntent resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      },
      type: 'object'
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
  description: 'The routing intent child resource of a Virtual hub.',
  type: 'object'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Network/HubVirtualNetworkConnection.md
var frontmatter = {
	"id": "HubVirtualNetworkConnection",
	"title": "HubVirtualNetworkConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "HubVirtualNetworkConnectionPut",
			"id": "hub-virtual-network-connection-put",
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
var contentHtml = `<h1 id="hub-virtual-network-connection">HubVirtualNetworkConnection</h1>
<p>Provides a <strong>HubVirtualNetworkConnection</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="hub-virtual-network-connection-put">HubVirtualNetworkConnectionPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;HubVirtualNetworkConnection&quot;,
    group: &quot;Network&quot;,
    name: &quot;myHubVirtualNetworkConnection&quot;,
    properties: () => ({
      properties: {
        remoteVirtualNetwork: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/SpokeVnet1&quot;,
        },
        enableInternetSecurity: false,
        routingConfiguration: {
          associatedRouteTable: {
            id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable1&quot;,
          },
          propagatedRouteTables: {
            labels: [&quot;label1&quot;, &quot;label2&quot;],
            ids: [
              {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable1&quot;,
              },
            ],
          },
          vnetRoutes: {
            staticRoutes: [
              {
                name: &quot;route1&quot;,
                addressPrefixes: [&quot;10.1.0.0/16&quot;, &quot;10.2.0.0/16&quot;],
                nextHopIpAddress: &quot;10.0.0.68&quot;,
              },
              {
                name: &quot;route2&quot;,
                addressPrefixes: [&quot;10.3.0.0/16&quot;, &quot;10.4.0.0/16&quot;],
                nextHopIpAddress: &quot;10.0.0.65&quot;,
              },
            ],
          },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetwork: &quot;myVirtualNetwork&quot;,
      routeTable: &quot;myRouteTable&quot;,
      virtualHub: &quot;myVirtualHub&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"HubVirtualNetworkConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myHubVirtualNetworkConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">remoteVirtualNetwork</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualNetworks/SpokeVnet1"</span>,
        },
        <span class="hljs-attr">enableInternetSecurity</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">routingConfiguration</span>: {
          <span class="hljs-attr">associatedRouteTable</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable1"</span>,
          },
          <span class="hljs-attr">propagatedRouteTables</span>: {
            <span class="hljs-attr">labels</span>: [<span class="hljs-string">"label1"</span>, <span class="hljs-string">"label2"</span>],
            <span class="hljs-attr">ids</span>: [
              {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable1"</span>,
              },
            ],
          },
          <span class="hljs-attr">vnetRoutes</span>: {
            <span class="hljs-attr">staticRoutes</span>: [
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"route1"</span>,
                <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.1.0.0/16"</span>, <span class="hljs-string">"10.2.0.0/16"</span>],
                <span class="hljs-attr">nextHopIpAddress</span>: <span class="hljs-string">"10.0.0.68"</span>,
              },
              {
                <span class="hljs-attr">name</span>: <span class="hljs-string">"route2"</span>,
                <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.3.0.0/16"</span>, <span class="hljs-string">"10.4.0.0/16"</span>],
                <span class="hljs-attr">nextHopIpAddress</span>: <span class="hljs-string">"10.0.0.65"</span>,
              },
            ],
          },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetwork</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"myRouteTable"</span>,
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualNetwork.md">VirtualNetwork</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the hub virtual network connection.',
      properties: {
        remoteVirtualNetwork: {
          description: 'Reference to the remote virtual network.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        allowHubToRemoteVnetTransit: {
          type: 'boolean',
          description: 'Deprecated: VirtualHub to RemoteVnet transit to enabled or not.'
        },
        allowRemoteVnetToUseHubVnetGateways: {
          type: 'boolean',
          description: &quot;Deprecated: Allow RemoteVnet to use Virtual Hub's gateways.&quot;
        },
        enableInternetSecurity: { type: 'boolean', description: 'Enable internet security.' },
        routingConfiguration: {
          description: 'The Routing Configuration indicating the associated and propagated route tables on this connection.',
          properties: {
            associatedRouteTable: {
              description: 'The resource id RouteTable associated with this RoutingConfiguration.',
              properties: { id: { type: 'string', description: 'Resource ID.' } },
              'x-ms-azure-resource': true
            },
            propagatedRouteTables: {
              description: 'The list of RouteTables to advertise the routes to.',
              properties: {
                labels: {
                  type: 'array',
                  description: 'The list of labels.',
                  items: { type: 'string' }
                },
                ids: {
                  type: 'array',
                  description: 'The list of resource ids of all the RouteTables.',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  }
                }
              }
            },
            vnetRoutes: {
              description: 'List of routes that control routing from VirtualHub into a virtual network connection.',
              properties: {
                staticRoutes: {
                  type: 'array',
                  description: 'List of all Static Routes.',
                  items: {
                    description: 'List of all Static Routes.',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the StaticRoute that is unique within a VnetRoute.'
                      },
                      addressPrefixes: {
                        type: 'array',
                        description: 'List of all address prefixes.',
                        items: { type: 'string' }
                      },
                      nextHopIpAddress: {
                        type: 'string',
                        description: 'The ip address of the next hop.'
                      }
                    }
                  }
                },
                bgpConnections: {
                  type: 'array',
                  readOnly: true,
                  description: 'The list of references to HubBgpConnection objects.',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  }
                }
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the hub virtual network connection resource.',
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
  description: 'HubVirtualNetworkConnection Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the hub virtual network connection.',
      properties: {
        remoteVirtualNetwork: {
          description: 'Reference to the remote virtual network.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        allowHubToRemoteVnetTransit: {
          type: 'boolean',
          description: 'Deprecated: VirtualHub to RemoteVnet transit to enabled or not.'
        },
        allowRemoteVnetToUseHubVnetGateways: {
          type: 'boolean',
          description: "Deprecated: Allow RemoteVnet to use Virtual Hub's gateways."
        },
        enableInternetSecurity: { type: 'boolean', description: 'Enable internet security.' },
        routingConfiguration: {
          description: 'The Routing Configuration indicating the associated and propagated route tables on this connection.',
          properties: {
            associatedRouteTable: {
              description: 'The resource id RouteTable associated with this RoutingConfiguration.',
              properties: { id: { type: 'string', description: 'Resource ID.' } },
              'x-ms-azure-resource': true
            },
            propagatedRouteTables: {
              description: 'The list of RouteTables to advertise the routes to.',
              properties: {
                labels: {
                  type: 'array',
                  description: 'The list of labels.',
                  items: { type: 'string' }
                },
                ids: {
                  type: 'array',
                  description: 'The list of resource ids of all the RouteTables.',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  }
                }
              }
            },
            vnetRoutes: {
              description: 'List of routes that control routing from VirtualHub into a virtual network connection.',
              properties: {
                staticRoutes: {
                  type: 'array',
                  description: 'List of all Static Routes.',
                  items: {
                    description: 'List of all Static Routes.',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the StaticRoute that is unique within a VnetRoute.'
                      },
                      addressPrefixes: {
                        type: 'array',
                        description: 'List of all address prefixes.',
                        items: { type: 'string' }
                      },
                      nextHopIpAddress: {
                        type: 'string',
                        description: 'The ip address of the next hop.'
                      }
                    }
                  }
                },
                bgpConnections: {
                  type: 'array',
                  readOnly: true,
                  description: 'The list of references to HubBgpConnection objects.',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  }
                }
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the hub virtual network connection resource.',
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
  description: 'HubVirtualNetworkConnection Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

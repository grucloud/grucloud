// docs/Providers/Azure/resources/Network/ExpressRouteConnection.md
var frontmatter = {
	"id": "ExpressRouteConnection",
	"title": "ExpressRouteConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ExpressRouteConnectionCreate",
			"id": "express-route-connection-create",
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
var contentHtml = `<h1 id="express-route-connection">ExpressRouteConnection</h1>
<p>Provides a <strong>ExpressRouteConnection</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="express-route-connection-create">ExpressRouteConnectionCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteConnection&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteConnection&quot;,
    properties: () => ({
      id: &quot;/subscriptions/subid/resourceGroups/resourceGroupName/providers/Microsoft.Network/expressRouteGateways/gateway-2/expressRouteConnections/connectionName&quot;,
      name: &quot;connectionName&quot;,
      properties: {
        routingWeight: 2,
        authorizationKey: &quot;authorizationKey&quot;,
        expressRouteCircuitPeering: {
          id: &quot;/subscriptions/subid/resourceGroups/resourceGroupName/providers/Microsoft.Network/expressRouteCircuits/circuitName/peerings/AzurePrivatePeering&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      expressRouteCircuitPeering: &quot;myExpressRouteCircuitPeering&quot;,
      routeTable: &quot;myRouteTable&quot;,
      expressRouteGateway: &quot;myExpressRouteGateway&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/resourceGroupName/providers/Microsoft.Network/expressRouteGateways/gateway-2/expressRouteConnections/connectionName"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"connectionName"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">routingWeight</span>: <span class="hljs-number">2</span>,
        <span class="hljs-attr">authorizationKey</span>: <span class="hljs-string">"authorizationKey"</span>,
        <span class="hljs-attr">expressRouteCircuitPeering</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/resourceGroupName/providers/Microsoft.Network/expressRouteCircuits/circuitName/peerings/AzurePrivatePeering"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">expressRouteCircuitPeering</span>: <span class="hljs-string">"myExpressRouteCircuitPeering"</span>,
      <span class="hljs-attr">routeTable</span>: <span class="hljs-string">"myRouteTable"</span>,
      <span class="hljs-attr">expressRouteGateway</span>: <span class="hljs-string">"myExpressRouteGateway"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/ExpressRouteCircuitPeering.md">ExpressRouteCircuitPeering</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
<li><a href="../Network/ExpressRouteGateway.md">ExpressRouteGateway</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  required: [ 'name' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route connection.',
      required: [ 'expressRouteCircuitPeering' ],
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route connection resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        expressRouteCircuitPeering: {
          description: 'The ExpressRoute circuit peering.',
          properties: {
            id: {
              type: 'string',
              description: 'The ID of the ExpressRoute circuit peering.'
            }
          }
        },
        authorizationKey: {
          type: 'string',
          description: 'Authorization key to establish the connection.'
        },
        routingWeight: {
          type: 'integer',
          description: 'The routing weight associated to the connection.'
        },
        enableInternetSecurity: { type: 'boolean', description: 'Enable internet security.' },
        expressRouteGatewayBypass: {
          type: 'boolean',
          description: 'Enable FastPath to vWan Firewall hub.'
        },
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
        }
      }
    },
    name: { type: 'string', description: 'The name of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'ExpressRouteConnection resource.'
}
" style="position: relative;">{
  required: [ 'name' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route connection.',
      required: [ 'expressRouteCircuitPeering' ],
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route connection resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        expressRouteCircuitPeering: {
          description: 'The ExpressRoute circuit peering.',
          properties: {
            id: {
              type: 'string',
              description: 'The ID of the ExpressRoute circuit peering.'
            }
          }
        },
        authorizationKey: {
          type: 'string',
          description: 'Authorization key to establish the connection.'
        },
        routingWeight: {
          type: 'integer',
          description: 'The routing weight associated to the connection.'
        },
        enableInternetSecurity: { type: 'boolean', description: 'Enable internet security.' },
        expressRouteGatewayBypass: {
          type: 'boolean',
          description: 'Enable FastPath to vWan Firewall hub.'
        },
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
        }
      }
    },
    name: { type: 'string', description: 'The name of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'ExpressRouteConnection resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

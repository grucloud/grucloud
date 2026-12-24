// docs/Providers/Azure/resources/Network/ExpressRouteGateway.md
var frontmatter = {
	"id": "ExpressRouteGateway",
	"title": "ExpressRouteGateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ExpressRouteGatewayCreate",
			"id": "express-route-gateway-create",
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
var contentHtml = `<h1 id="express-route-gateway">ExpressRouteGateway</h1>
<p>Provides a <strong>ExpressRouteGateway</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="express-route-gateway-create">ExpressRouteGatewayCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteGateway&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteGateway&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        virtualHub: {
          id: &quot;/subscriptions/subid/resourceGroups/resourceGroupId/providers/Microsoft.Network/virtualHubs/virtualHubName&quot;,
        },
        autoScaleConfiguration: { bounds: { min: 3 } },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      expressRouteConnections: [&quot;myExpressRouteConnection&quot;],
      expressRouteCircuitPeerings: [&quot;myExpressRouteCircuitPeering&quot;],
      routeTables: [&quot;myRouteTable&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualHub</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/resourceGroupId/providers/Microsoft.Network/virtualHubs/virtualHubName"</span>,
        },
        <span class="hljs-attr">autoScaleConfiguration</span>: { <span class="hljs-attr">bounds</span>: { <span class="hljs-attr">min</span>: <span class="hljs-number">3</span> } },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">expressRouteConnections</span>: [<span class="hljs-string">"myExpressRouteConnection"</span>],
      <span class="hljs-attr">expressRouteCircuitPeerings</span>: [<span class="hljs-string">"myExpressRouteCircuitPeering"</span>],
      <span class="hljs-attr">routeTables</span>: [<span class="hljs-string">"myRouteTable"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/ExpressRouteConnection.md">ExpressRouteConnection</a></li>
<li><a href="../Network/ExpressRouteCircuitPeering.md">ExpressRouteCircuitPeering</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route gateway.',
      required: [ 'virtualHub' ],
      properties: {
        autoScaleConfiguration: {
          properties: {
            bounds: {
              properties: {
                min: {
                  type: 'integer',
                  description: 'Minimum number of scale units deployed for ExpressRoute gateway.'
                },
                max: {
                  type: 'integer',
                  description: 'Maximum number of scale units deployed for ExpressRoute gateway.'
                }
              },
              description: 'Minimum and maximum number of scale units to deploy.'
            }
          },
          description: 'Configuration for auto scaling.'
        },
        expressRouteConnections: {
          type: 'array',
          description: 'List of ExpressRoute connections to the ExpressRoute gateway.',
          items: {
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
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Enable internet security.'
                  },
                  expressRouteGatewayBypass: {
                    type: 'boolean',
                    description: 'Enable FastPath to vWan Firewall hub.'
                  },
                  routingConfiguration: {
                    description: 'The Routing Configuration indicating the associated and propagated route tables on this connection.',
                    properties: {
                      associatedRouteTable: {
                        description: 'The resource id RouteTable associated with this RoutingConfiguration.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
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
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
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
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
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
              name: {
                type: 'string',
                description: 'The name of the resource.'
              }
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
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        virtualHub: {
          description: 'The Virtual Hub where the ExpressRoute gateway is or will be deployed.',
          properties: {
            id: {
              type: 'string',
              description: 'The resource URI for the Virtual Hub where the ExpressRoute gateway is or will be deployed. The Virtual Hub resource and the ExpressRoute gateway resource reside in the same subscription.'
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'ExpressRoute gateway resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route gateway.',
      required: [ 'virtualHub' ],
      properties: {
        autoScaleConfiguration: {
          properties: {
            bounds: {
              properties: {
                min: {
                  type: 'integer',
                  description: 'Minimum number of scale units deployed for ExpressRoute gateway.'
                },
                max: {
                  type: 'integer',
                  description: 'Maximum number of scale units deployed for ExpressRoute gateway.'
                }
              },
              description: 'Minimum and maximum number of scale units to deploy.'
            }
          },
          description: 'Configuration for auto scaling.'
        },
        expressRouteConnections: {
          type: 'array',
          description: 'List of ExpressRoute connections to the ExpressRoute gateway.',
          items: {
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
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Enable internet security.'
                  },
                  expressRouteGatewayBypass: {
                    type: 'boolean',
                    description: 'Enable FastPath to vWan Firewall hub.'
                  },
                  routingConfiguration: {
                    description: 'The Routing Configuration indicating the associated and propagated route tables on this connection.',
                    properties: {
                      associatedRouteTable: {
                        description: 'The resource id RouteTable associated with this RoutingConfiguration.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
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
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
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
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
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
              name: {
                type: 'string',
                description: 'The name of the resource.'
              }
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
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        virtualHub: {
          description: 'The Virtual Hub where the ExpressRoute gateway is or will be deployed.',
          properties: {
            id: {
              type: 'string',
              description: 'The resource URI for the Virtual Hub where the ExpressRoute gateway is or will be deployed. The Virtual Hub resource and the ExpressRoute gateway resource reside in the same subscription.'
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'ExpressRoute gateway resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Network/ExpressRouteCircuit.md
var frontmatter = {
	"id": "ExpressRouteCircuit",
	"title": "ExpressRouteCircuit"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create ExpressRouteCircuit",
			"id": "create-express-route-circuit",
			"level": 3,
			"children": []
		}, {
			"value": "Create ExpressRouteCircuit on ExpressRoutePort",
			"id": "create-express-route-circuit-on-express-route-port",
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
var contentHtml = `<h1 id="express-route-circuit">ExpressRouteCircuit</h1>
<p>Provides a <strong>ExpressRouteCircuit</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-express-route-circuit">Create ExpressRouteCircuit</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteCircuit&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteCircuit&quot;,
    properties: () => ({
      sku: {
        name: &quot;Standard_MeteredData&quot;,
        tier: &quot;Standard&quot;,
        family: &quot;MeteredData&quot;,
      },
      properties: {
        authorizations: [],
        peerings: [],
        allowClassicOperations: false,
        serviceProviderProperties: {
          serviceProviderName: &quot;Equinix&quot;,
          peeringLocation: &quot;Silicon Valley&quot;,
          bandwidthInMbps: 200,
        },
      },
      location: &quot;Brazil South&quot;,
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      routeFilters: [&quot;myRouteFilter&quot;],
      expressRouteConnections: [&quot;myExpressRouteConnection&quot;],
      connections: [&quot;myConnection&quot;],
      expressRouteCircuitPeerings: [&quot;myExpressRouteCircuitPeering&quot;],
      route: &quot;myRoute&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteCircuit"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteCircuit"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">sku</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_MeteredData"</span>,
        <span class="hljs-attr">tier</span>: <span class="hljs-string">"Standard"</span>,
        <span class="hljs-attr">family</span>: <span class="hljs-string">"MeteredData"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">authorizations</span>: [],
        <span class="hljs-attr">peerings</span>: [],
        <span class="hljs-attr">allowClassicOperations</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">serviceProviderProperties</span>: {
          <span class="hljs-attr">serviceProviderName</span>: <span class="hljs-string">"Equinix"</span>,
          <span class="hljs-attr">peeringLocation</span>: <span class="hljs-string">"Silicon Valley"</span>,
          <span class="hljs-attr">bandwidthInMbps</span>: <span class="hljs-number">200</span>,
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"Brazil South"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">routeFilters</span>: [<span class="hljs-string">"myRouteFilter"</span>],
      <span class="hljs-attr">expressRouteConnections</span>: [<span class="hljs-string">"myExpressRouteConnection"</span>],
      <span class="hljs-attr">connections</span>: [<span class="hljs-string">"myConnection"</span>],
      <span class="hljs-attr">expressRouteCircuitPeerings</span>: [<span class="hljs-string">"myExpressRouteCircuitPeering"</span>],
      <span class="hljs-attr">route</span>: <span class="hljs-string">"myRoute"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-express-route-circuit-on-express-route-port">Create ExpressRouteCircuit on ExpressRoutePort</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteCircuit&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteCircuit&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      sku: {
        name: &quot;Premium_MeteredData&quot;,
        tier: &quot;Premium&quot;,
        family: &quot;MeteredData&quot;,
      },
      properties: {
        expressRoutePort: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/expressRoutePorts/portName&quot;,
        },
        authorizationKey: &quot;b0be57f5-1fba-463b-adec-ffe767354cdd&quot;,
        bandwidthInGbps: 10,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      routeFilters: [&quot;myRouteFilter&quot;],
      expressRouteConnections: [&quot;myExpressRouteConnection&quot;],
      connections: [&quot;myConnection&quot;],
      expressRouteCircuitPeerings: [&quot;myExpressRouteCircuitPeering&quot;],
      route: &quot;myRoute&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteCircuit"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteCircuit"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">sku</span>: {
        <span class="hljs-attr">name</span>: <span class="hljs-string">"Premium_MeteredData"</span>,
        <span class="hljs-attr">tier</span>: <span class="hljs-string">"Premium"</span>,
        <span class="hljs-attr">family</span>: <span class="hljs-string">"MeteredData"</span>,
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">expressRoutePort</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/expressRoutePorts/portName"</span>,
        },
        <span class="hljs-attr">authorizationKey</span>: <span class="hljs-string">"b0be57f5-1fba-463b-adec-ffe767354cdd"</span>,
        <span class="hljs-attr">bandwidthInGbps</span>: <span class="hljs-number">10</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">routeFilters</span>: [<span class="hljs-string">"myRouteFilter"</span>],
      <span class="hljs-attr">expressRouteConnections</span>: [<span class="hljs-string">"myExpressRouteConnection"</span>],
      <span class="hljs-attr">connections</span>: [<span class="hljs-string">"myConnection"</span>],
      <span class="hljs-attr">expressRouteCircuitPeerings</span>: [<span class="hljs-string">"myExpressRouteCircuitPeering"</span>],
      <span class="hljs-attr">route</span>: <span class="hljs-string">"myRoute"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/RouteFilter.md">RouteFilter</a></li>
<li><a href="../Network/ExpressRouteConnection.md">ExpressRouteConnection</a></li>
<li><a href="../Web/Connection.md">Connection</a></li>
<li><a href="../Network/ExpressRouteCircuitPeering.md">ExpressRouteCircuitPeering</a></li>
<li><a href="../Network/Route.md">Route</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    sku: {
      description: 'The SKU.',
      properties: {
        name: { type: 'string', description: 'The name of the SKU.' },
        tier: {
          type: 'string',
          description: 'The tier of the SKU.',
          enum: [ 'Standard', 'Premium', 'Basic', 'Local' ],
          'x-ms-enum': { name: 'ExpressRouteCircuitSkuTier', modelAsString: true }
        },
        family: {
          type: 'string',
          description: 'The family of the SKU.',
          enum: [ 'UnlimitedData', 'MeteredData' ],
          'x-ms-enum': { name: 'ExpressRouteCircuitSkuFamily', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route circuit.',
      properties: {
        allowClassicOperations: { type: 'boolean', description: 'Allow classic operations.' },
        circuitProvisioningState: {
          type: 'string',
          description: 'The CircuitProvisioningState state of the resource.'
        },
        serviceProviderProvisioningState: {
          description: 'The ServiceProviderProvisioningState state of the resource.',
          type: 'string',
          enum: [
            'NotProvisioned',
            'Provisioning',
            'Provisioned',
            'Deprovisioning'
          ],
          'x-ms-enum': {
            name: 'ServiceProviderProvisioningState',
            modelAsString: true
          }
        },
        authorizations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the express route circuit authorization.',
                properties: {
                  authorizationKey: {
                    type: 'string',
                    description: 'The authorization key.'
                  },
                  authorizationUseStatus: {
                    type: 'string',
                    description: 'The authorization use status.',
                    enum: [ 'Available', 'InUse' ],
                    'x-ms-enum': {
                      name: 'AuthorizationUseStatus',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the authorization resource.',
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
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Authorization in an ExpressRouteCircuit resource.'
          },
          description: 'The list of authorizations.'
        },
        peerings: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the express route circuit peering.',
                properties: {
                  peeringType: {
                    description: 'The peering type.',
                    type: 'string',
                    enum: [
                      'AzurePublicPeering',
                      'AzurePrivatePeering',
                      'MicrosoftPeering'
                    ],
                    'x-ms-enum': {
                      name: 'ExpressRoutePeeringType',
                      modelAsString: true
                    }
                  },
                  state: {
                    description: 'The peering state.',
                    type: 'string',
                    enum: [ 'Disabled', 'Enabled' ],
                    'x-ms-enum': {
                      name: 'ExpressRoutePeeringState',
                      modelAsString: true
                    }
                  },
                  azureASN: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The Azure ASN.'
                  },
                  peerASN: {
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 4294967295,
                    description: 'The peer ASN.'
                  },
                  primaryPeerAddressPrefix: {
                    type: 'string',
                    description: 'The primary address prefix.'
                  },
                  secondaryPeerAddressPrefix: {
                    type: 'string',
                    description: 'The secondary address prefix.'
                  },
                  primaryAzurePort: { type: 'string', description: 'The primary port.' },
                  secondaryAzurePort: {
                    type: 'string',
                    description: 'The secondary port.'
                  },
                  sharedKey: { type: 'string', description: 'The shared key.' },
                  vlanId: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The VLAN ID.'
                  },
                  microsoftPeeringConfig: {
                    description: 'The Microsoft peering configuration.',
                    properties: {
                      advertisedPublicPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'The reference to AdvertisedPublicPrefixes.'
                      },
                      advertisedCommunities: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'The communities of bgp peering. Specified for microsoft peering.'
                      },
                      advertisedPublicPrefixesState: {
                        readOnly: true,
                        type: 'string',
                        description: 'The advertised public prefix state of the Peering resource.',
                        enum: [
                          'NotConfigured',
                          'Configuring',
                          'Configured',
                          'ValidationNeeded'
                        ],
                        'x-ms-enum': {
                          name: 'ExpressRouteCircuitPeeringAdvertisedPublicPrefixState',
                          modelAsString: true
                        }
                      },
                      legacyMode: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The legacy mode of the peering.'
                      },
                      customerASN: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The CustomerASN of the peering.'
                      },
                      routingRegistryName: {
                        type: 'string',
                        description: 'The RoutingRegistryName of the configuration.'
                      }
                    }
                  },
                  stats: {
                    description: 'The peering stats of express route circuit.',
                    properties: {
                      primarybytesIn: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The Primary BytesIn of the peering.'
                      },
                      primarybytesOut: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The primary BytesOut of the peering.'
                      },
                      secondarybytesIn: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The secondary BytesIn of the peering.'
                      },
                      secondarybytesOut: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The secondary BytesOut of the peering.'
                      }
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the express route circuit peering resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  gatewayManagerEtag: {
                    type: 'string',
                    description: 'The GatewayManager Etag.'
                  },
                  lastModifiedBy: {
                    readOnly: true,
                    type: 'string',
                    description: 'Who was the last to modify the peering.'
                  },
                  routeFilter: {
                    description: 'The reference to the RouteFilter resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  ipv6PeeringConfig: {
                    description: 'The IPv6 peering configuration.',
                    properties: {
                      primaryPeerAddressPrefix: {
                        type: 'string',
                        description: 'The primary address prefix.'
                      },
                      secondaryPeerAddressPrefix: {
                        type: 'string',
                        description: 'The secondary address prefix.'
                      },
                      microsoftPeeringConfig: {
                        description: 'The Microsoft peering configuration.',
                        properties: {
                          advertisedPublicPrefixes: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'The reference to AdvertisedPublicPrefixes.'
                          },
                          advertisedCommunities: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'The communities of bgp peering. Specified for microsoft peering.'
                          },
                          advertisedPublicPrefixesState: {
                            readOnly: true,
                            type: 'string',
                            description: 'The advertised public prefix state of the Peering resource.',
                            enum: [
                              'NotConfigured',
                              'Configuring',
                              'Configured',
                              'ValidationNeeded'
                            ],
                            'x-ms-enum': {
                              name: 'ExpressRouteCircuitPeeringAdvertisedPublicPrefixState',
                              modelAsString: true
                            }
                          },
                          legacyMode: {
                            type: 'integer',
                            format: 'int32',
                            description: 'The legacy mode of the peering.'
                          },
                          customerASN: {
                            type: 'integer',
                            format: 'int32',
                            description: 'The CustomerASN of the peering.'
                          },
                          routingRegistryName: {
                            type: 'string',
                            description: 'The RoutingRegistryName of the configuration.'
                          }
                        }
                      },
                      routeFilter: {
                        description: 'The reference to the RouteFilter resource.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      state: {
                        type: 'string',
                        description: 'The state of peering.',
                        enum: [ 'Disabled', 'Enabled' ],
                        'x-ms-enum': {
                          name: 'ExpressRouteCircuitPeeringState',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  expressRouteConnection: {
                    description: 'The ExpressRoute connection.',
                    properties: {
                      id: {
                        type: 'string',
                        readOnly: true,
                        description: 'The ID of the ExpressRouteConnection.'
                      }
                    }
                  },
                  connections: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the express route circuit connection.',
                          properties: {
                            expressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            peerExpressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            addressPrefix: {
                              type: 'string',
                              description: '/29 IP address space to carve out Customer addresses for tunnels.'
                            },
                            authorizationKey: {
                              type: 'string',
                              description: 'The authorization key.'
                            },
                            ipv6CircuitConnectionConfig: {
                              description: 'IPv6 Address PrefixProperties of the express route circuit connection.',
                              properties: {
                                addressPrefix: {
                                  type: 'string',
                                  description: '/125 IP address space to carve out customer addresses for global reach.'
                                },
                                circuitConnectionStatus: {
                                  readOnly: true,
                                  description: 'Express Route Circuit connection state.',
                                  type: 'string',
                                  enum: [
                                    'Connected',
                                    'Connecting',
                                    'Disconnected'
                                  ],
                                  'x-ms-enum': {
                                    name: 'CircuitConnectionStatus',
                                    modelAsString: true
                                  }
                                }
                              }
                            },
                            circuitConnectionStatus: {
                              description: 'Express Route Circuit connection state.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Connected',
                                'Connecting',
                                'Disconnected'
                              ],
                              'x-ms-enum': {
                                name: 'CircuitConnectionStatus',
                                modelAsString: true
                              }
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the express route circuit connection resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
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
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Type of the resource.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
                    },
                    description: 'The list of circuit connections associated with Azure Private Peering for this circuit.'
                  },
                  peeredConnections: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the peer express route circuit connection.',
                          properties: {
                            expressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            peerExpressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            addressPrefix: {
                              type: 'string',
                              description: '/29 IP address space to carve out Customer addresses for tunnels.'
                            },
                            circuitConnectionStatus: {
                              description: 'Express Route Circuit connection state.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Connected',
                                'Connecting',
                                'Disconnected'
                              ],
                              'x-ms-enum': {
                                name: 'CircuitConnectionStatus',
                                modelAsString: true
                              }
                            },
                            connectionName: {
                              type: 'string',
                              description: 'The name of the express route circuit connection resource.'
                            },
                            authResourceGuid: {
                              type: 'string',
                              description: 'The resource guid of the authorization used for the express route circuit connection.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the peer express route circuit connection resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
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
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Type of the resource.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Peer Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
                    },
                    readOnly: true,
                    description: 'The list of peered circuit connections associated with Azure Private Peering for this circuit.'
                  }
                }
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
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Peering in an ExpressRouteCircuit resource.'
          },
          description: 'The list of peerings.'
        },
        serviceKey: { type: 'string', description: 'The ServiceKey.' },
        serviceProviderNotes: { type: 'string', description: 'The ServiceProviderNotes.' },
        serviceProviderProperties: {
          description: 'The ServiceProviderProperties.',
          properties: {
            serviceProviderName: { type: 'string', description: 'The serviceProviderName.' },
            peeringLocation: { type: 'string', description: 'The peering location.' },
            bandwidthInMbps: {
              type: 'integer',
              format: 'int32',
              description: 'The BandwidthInMbps.'
            }
          }
        },
        expressRoutePort: {
          description: 'The reference to the ExpressRoutePort resource when the circuit is provisioned on an ExpressRoutePort resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        bandwidthInGbps: {
          type: 'number',
          description: 'The bandwidth of the circuit when the circuit is provisioned on an ExpressRoutePort resource.'
        },
        stag: {
          readOnly: true,
          type: 'integer',
          format: 'int32',
          description: 'The identifier of the circuit traffic. Outer tag for QinQ encapsulation.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route circuit resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        gatewayManagerEtag: { type: 'string', description: 'The GatewayManager Etag.' },
        globalReachEnabled: {
          type: 'boolean',
          description: 'Flag denoting global reach status.'
        },
        authorizationKey: { type: 'string', description: 'The authorizationKey.' }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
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
  description: 'ExpressRouteCircuit resource.'
}
" style="position: relative;">{
  properties: {
    sku: {
      description: 'The SKU.',
      properties: {
        name: { type: 'string', description: 'The name of the SKU.' },
        tier: {
          type: 'string',
          description: 'The tier of the SKU.',
          enum: [ 'Standard', 'Premium', 'Basic', 'Local' ],
          'x-ms-enum': { name: 'ExpressRouteCircuitSkuTier', modelAsString: true }
        },
        family: {
          type: 'string',
          description: 'The family of the SKU.',
          enum: [ 'UnlimitedData', 'MeteredData' ],
          'x-ms-enum': { name: 'ExpressRouteCircuitSkuFamily', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the express route circuit.',
      properties: {
        allowClassicOperations: { type: 'boolean', description: 'Allow classic operations.' },
        circuitProvisioningState: {
          type: 'string',
          description: 'The CircuitProvisioningState state of the resource.'
        },
        serviceProviderProvisioningState: {
          description: 'The ServiceProviderProvisioningState state of the resource.',
          type: 'string',
          enum: [
            'NotProvisioned',
            'Provisioning',
            'Provisioned',
            'Deprovisioning'
          ],
          'x-ms-enum': {
            name: 'ServiceProviderProvisioningState',
            modelAsString: true
          }
        },
        authorizations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the express route circuit authorization.',
                properties: {
                  authorizationKey: {
                    type: 'string',
                    description: 'The authorization key.'
                  },
                  authorizationUseStatus: {
                    type: 'string',
                    description: 'The authorization use status.',
                    enum: [ 'Available', 'InUse' ],
                    'x-ms-enum': {
                      name: 'AuthorizationUseStatus',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the authorization resource.',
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
                readOnly: true,
                type: 'string',
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Authorization in an ExpressRouteCircuit resource.'
          },
          description: 'The list of authorizations.'
        },
        peerings: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the express route circuit peering.',
                properties: {
                  peeringType: {
                    description: 'The peering type.',
                    type: 'string',
                    enum: [
                      'AzurePublicPeering',
                      'AzurePrivatePeering',
                      'MicrosoftPeering'
                    ],
                    'x-ms-enum': {
                      name: 'ExpressRoutePeeringType',
                      modelAsString: true
                    }
                  },
                  state: {
                    description: 'The peering state.',
                    type: 'string',
                    enum: [ 'Disabled', 'Enabled' ],
                    'x-ms-enum': {
                      name: 'ExpressRoutePeeringState',
                      modelAsString: true
                    }
                  },
                  azureASN: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The Azure ASN.'
                  },
                  peerASN: {
                    type: 'integer',
                    format: 'int64',
                    minimum: 1,
                    maximum: 4294967295,
                    description: 'The peer ASN.'
                  },
                  primaryPeerAddressPrefix: {
                    type: 'string',
                    description: 'The primary address prefix.'
                  },
                  secondaryPeerAddressPrefix: {
                    type: 'string',
                    description: 'The secondary address prefix.'
                  },
                  primaryAzurePort: { type: 'string', description: 'The primary port.' },
                  secondaryAzurePort: {
                    type: 'string',
                    description: 'The secondary port.'
                  },
                  sharedKey: { type: 'string', description: 'The shared key.' },
                  vlanId: {
                    type: 'integer',
                    format: 'int32',
                    description: 'The VLAN ID.'
                  },
                  microsoftPeeringConfig: {
                    description: 'The Microsoft peering configuration.',
                    properties: {
                      advertisedPublicPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'The reference to AdvertisedPublicPrefixes.'
                      },
                      advertisedCommunities: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'The communities of bgp peering. Specified for microsoft peering.'
                      },
                      advertisedPublicPrefixesState: {
                        readOnly: true,
                        type: 'string',
                        description: 'The advertised public prefix state of the Peering resource.',
                        enum: [
                          'NotConfigured',
                          'Configuring',
                          'Configured',
                          'ValidationNeeded'
                        ],
                        'x-ms-enum': {
                          name: 'ExpressRouteCircuitPeeringAdvertisedPublicPrefixState',
                          modelAsString: true
                        }
                      },
                      legacyMode: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The legacy mode of the peering.'
                      },
                      customerASN: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The CustomerASN of the peering.'
                      },
                      routingRegistryName: {
                        type: 'string',
                        description: 'The RoutingRegistryName of the configuration.'
                      }
                    }
                  },
                  stats: {
                    description: 'The peering stats of express route circuit.',
                    properties: {
                      primarybytesIn: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The Primary BytesIn of the peering.'
                      },
                      primarybytesOut: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The primary BytesOut of the peering.'
                      },
                      secondarybytesIn: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The secondary BytesIn of the peering.'
                      },
                      secondarybytesOut: {
                        type: 'integer',
                        format: 'int64',
                        description: 'The secondary BytesOut of the peering.'
                      }
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the express route circuit peering resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  gatewayManagerEtag: {
                    type: 'string',
                    description: 'The GatewayManager Etag.'
                  },
                  lastModifiedBy: {
                    readOnly: true,
                    type: 'string',
                    description: 'Who was the last to modify the peering.'
                  },
                  routeFilter: {
                    description: 'The reference to the RouteFilter resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  ipv6PeeringConfig: {
                    description: 'The IPv6 peering configuration.',
                    properties: {
                      primaryPeerAddressPrefix: {
                        type: 'string',
                        description: 'The primary address prefix.'
                      },
                      secondaryPeerAddressPrefix: {
                        type: 'string',
                        description: 'The secondary address prefix.'
                      },
                      microsoftPeeringConfig: {
                        description: 'The Microsoft peering configuration.',
                        properties: {
                          advertisedPublicPrefixes: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'The reference to AdvertisedPublicPrefixes.'
                          },
                          advertisedCommunities: {
                            type: 'array',
                            items: { type: 'string' },
                            description: 'The communities of bgp peering. Specified for microsoft peering.'
                          },
                          advertisedPublicPrefixesState: {
                            readOnly: true,
                            type: 'string',
                            description: 'The advertised public prefix state of the Peering resource.',
                            enum: [
                              'NotConfigured',
                              'Configuring',
                              'Configured',
                              'ValidationNeeded'
                            ],
                            'x-ms-enum': {
                              name: 'ExpressRouteCircuitPeeringAdvertisedPublicPrefixState',
                              modelAsString: true
                            }
                          },
                          legacyMode: {
                            type: 'integer',
                            format: 'int32',
                            description: 'The legacy mode of the peering.'
                          },
                          customerASN: {
                            type: 'integer',
                            format: 'int32',
                            description: 'The CustomerASN of the peering.'
                          },
                          routingRegistryName: {
                            type: 'string',
                            description: 'The RoutingRegistryName of the configuration.'
                          }
                        }
                      },
                      routeFilter: {
                        description: 'The reference to the RouteFilter resource.',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource ID.'
                          }
                        },
                        'x-ms-azure-resource': true
                      },
                      state: {
                        type: 'string',
                        description: 'The state of peering.',
                        enum: [ 'Disabled', 'Enabled' ],
                        'x-ms-enum': {
                          name: 'ExpressRouteCircuitPeeringState',
                          modelAsString: true
                        }
                      }
                    }
                  },
                  expressRouteConnection: {
                    description: 'The ExpressRoute connection.',
                    properties: {
                      id: {
                        type: 'string',
                        readOnly: true,
                        description: 'The ID of the ExpressRouteConnection.'
                      }
                    }
                  },
                  connections: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the express route circuit connection.',
                          properties: {
                            expressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            peerExpressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            addressPrefix: {
                              type: 'string',
                              description: '/29 IP address space to carve out Customer addresses for tunnels.'
                            },
                            authorizationKey: {
                              type: 'string',
                              description: 'The authorization key.'
                            },
                            ipv6CircuitConnectionConfig: {
                              description: 'IPv6 Address PrefixProperties of the express route circuit connection.',
                              properties: {
                                addressPrefix: {
                                  type: 'string',
                                  description: '/125 IP address space to carve out customer addresses for global reach.'
                                },
                                circuitConnectionStatus: {
                                  readOnly: true,
                                  description: 'Express Route Circuit connection state.',
                                  type: 'string',
                                  enum: [
                                    'Connected',
                                    'Connecting',
                                    'Disconnected'
                                  ],
                                  'x-ms-enum': {
                                    name: 'CircuitConnectionStatus',
                                    modelAsString: true
                                  }
                                }
                              }
                            },
                            circuitConnectionStatus: {
                              description: 'Express Route Circuit connection state.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Connected',
                                'Connecting',
                                'Disconnected'
                              ],
                              'x-ms-enum': {
                                name: 'CircuitConnectionStatus',
                                modelAsString: true
                              }
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the express route circuit connection resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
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
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Type of the resource.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
                    },
                    description: 'The list of circuit connections associated with Azure Private Peering for this circuit.'
                  },
                  peeredConnections: {
                    type: 'array',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the peer express route circuit connection.',
                          properties: {
                            expressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            peerExpressRouteCircuitPeering: {
                              description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            addressPrefix: {
                              type: 'string',
                              description: '/29 IP address space to carve out Customer addresses for tunnels.'
                            },
                            circuitConnectionStatus: {
                              description: 'Express Route Circuit connection state.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Connected',
                                'Connecting',
                                'Disconnected'
                              ],
                              'x-ms-enum': {
                                name: 'CircuitConnectionStatus',
                                modelAsString: true
                              }
                            },
                            connectionName: {
                              type: 'string',
                              description: 'The name of the express route circuit connection resource.'
                            },
                            authResourceGuid: {
                              type: 'string',
                              description: 'The resource guid of the authorization used for the express route circuit connection.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the peer express route circuit connection resource.',
                              type: 'string',
                              enum: [
                                'Succeeded',
                                'Updating',
                                'Deleting',
                                'Failed'
                              ],
                              'x-ms-enum': {
                                name: 'ProvisioningState',
                                modelAsString: true
                              }
                            }
                          }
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
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Type of the resource.'
                        }
                      },
                      allOf: [
                        {
                          properties: {
                            id: {
                              type: 'string',
                              description: 'Resource ID.'
                            }
                          },
                          description: 'Reference to another subresource.',
                          'x-ms-azure-resource': true
                        }
                      ],
                      description: 'Peer Express Route Circuit Connection in an ExpressRouteCircuitPeering resource.'
                    },
                    readOnly: true,
                    description: 'The list of peered circuit connections associated with Azure Private Peering for this circuit.'
                  }
                }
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
              type: {
                readOnly: true,
                type: 'string',
                description: 'Type of the resource.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'Peering in an ExpressRouteCircuit resource.'
          },
          description: 'The list of peerings.'
        },
        serviceKey: { type: 'string', description: 'The ServiceKey.' },
        serviceProviderNotes: { type: 'string', description: 'The ServiceProviderNotes.' },
        serviceProviderProperties: {
          description: 'The ServiceProviderProperties.',
          properties: {
            serviceProviderName: { type: 'string', description: 'The serviceProviderName.' },
            peeringLocation: { type: 'string', description: 'The peering location.' },
            bandwidthInMbps: {
              type: 'integer',
              format: 'int32',
              description: 'The BandwidthInMbps.'
            }
          }
        },
        expressRoutePort: {
          description: 'The reference to the ExpressRoutePort resource when the circuit is provisioned on an ExpressRoutePort resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        bandwidthInGbps: {
          type: 'number',
          description: 'The bandwidth of the circuit when the circuit is provisioned on an ExpressRoutePort resource.'
        },
        stag: {
          readOnly: true,
          type: 'integer',
          format: 'int32',
          description: 'The identifier of the circuit traffic. Outer tag for QinQ encapsulation.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the express route circuit resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        gatewayManagerEtag: { type: 'string', description: 'The GatewayManager Etag.' },
        globalReachEnabled: {
          type: 'boolean',
          description: 'Flag denoting global reach status.'
        },
        authorizationKey: { type: 'string', description: 'The authorizationKey.' }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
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
  description: 'ExpressRouteCircuit resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/expressRouteCircuit.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

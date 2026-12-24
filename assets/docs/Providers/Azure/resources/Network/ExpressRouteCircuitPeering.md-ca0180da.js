// docs/Providers/Azure/resources/Network/ExpressRouteCircuitPeering.md
var frontmatter = {
	"id": "ExpressRouteCircuitPeering",
	"title": "ExpressRouteCircuitPeering"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create ExpressRouteCircuit Peerings",
			"id": "create-express-route-circuit-peerings",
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
var contentHtml = `<h1 id="express-route-circuit-peering">ExpressRouteCircuitPeering</h1>
<p>Provides a <strong>ExpressRouteCircuitPeering</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-express-route-circuit-peerings">Create ExpressRouteCircuit Peerings</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRouteCircuitPeering&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRouteCircuitPeering&quot;,
    properties: () => ({
      properties: {
        peerASN: 200,
        primaryPeerAddressPrefix: &quot;192.168.16.252/30&quot;,
        secondaryPeerAddressPrefix: &quot;192.168.18.252/30&quot;,
        vlanId: 200,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      routeFilter: &quot;myRouteFilter&quot;,
      expressRouteConnection: &quot;myExpressRouteConnection&quot;,
      connections: [&quot;myConnection&quot;],
      circuit: &quot;myExpressRouteCircuit&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRouteCircuitPeering"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRouteCircuitPeering"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">peerASN</span>: <span class="hljs-number">200</span>,
        <span class="hljs-attr">primaryPeerAddressPrefix</span>: <span class="hljs-string">"192.168.16.252/30"</span>,
        <span class="hljs-attr">secondaryPeerAddressPrefix</span>: <span class="hljs-string">"192.168.18.252/30"</span>,
        <span class="hljs-attr">vlanId</span>: <span class="hljs-number">200</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">routeFilter</span>: <span class="hljs-string">"myRouteFilter"</span>,
      <span class="hljs-attr">expressRouteConnection</span>: <span class="hljs-string">"myExpressRouteConnection"</span>,
      <span class="hljs-attr">connections</span>: [<span class="hljs-string">"myConnection"</span>],
      <span class="hljs-attr">circuit</span>: <span class="hljs-string">"myExpressRouteCircuit"</span>,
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
<li><a href="../Network/ExpressRouteCircuit.md">ExpressRouteCircuit</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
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
          'x-ms-enum': { name: 'ExpressRoutePeeringType', modelAsString: true }
        },
        state: {
          description: 'The peering state.',
          type: 'string',
          enum: [ 'Disabled', 'Enabled' ],
          'x-ms-enum': { name: 'ExpressRoutePeeringState', modelAsString: true }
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
        primaryPeerAddressPrefix: { type: 'string', description: 'The primary address prefix.' },
        secondaryPeerAddressPrefix: {
          type: 'string',
          description: 'The secondary address prefix.'
        },
        primaryAzurePort: { type: 'string', description: 'The primary port.' },
        secondaryAzurePort: { type: 'string', description: 'The secondary port.' },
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
        gatewayManagerEtag: { type: 'string', description: 'The GatewayManager Etag.' },
        lastModifiedBy: {
          readOnly: true,
          type: 'string',
          description: 'Who was the last to modify the peering.'
        },
        routeFilter: {
          description: 'The reference to the RouteFilter resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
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
              properties: { id: { type: 'string', description: 'Resource ID.' } },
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
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  peerExpressRouteCircuitPeering: {
                    description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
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
                        enum: [ 'Connected', 'Connecting', 'Disconnected' ],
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
                    enum: [ 'Connected', 'Connecting', 'Disconnected' ],
                    'x-ms-enum': {
                      name: 'CircuitConnectionStatus',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the express route circuit connection resource.',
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
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  peerExpressRouteCircuitPeering: {
                    description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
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
                    enum: [ 'Connected', 'Connecting', 'Disconnected' ],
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
}
" style="position: relative;">{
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
          'x-ms-enum': { name: 'ExpressRoutePeeringType', modelAsString: true }
        },
        state: {
          description: 'The peering state.',
          type: 'string',
          enum: [ 'Disabled', 'Enabled' ],
          'x-ms-enum': { name: 'ExpressRoutePeeringState', modelAsString: true }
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
        primaryPeerAddressPrefix: { type: 'string', description: 'The primary address prefix.' },
        secondaryPeerAddressPrefix: {
          type: 'string',
          description: 'The secondary address prefix.'
        },
        primaryAzurePort: { type: 'string', description: 'The primary port.' },
        secondaryAzurePort: { type: 'string', description: 'The secondary port.' },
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
        gatewayManagerEtag: { type: 'string', description: 'The GatewayManager Etag.' },
        lastModifiedBy: {
          readOnly: true,
          type: 'string',
          description: 'Who was the last to modify the peering.'
        },
        routeFilter: {
          description: 'The reference to the RouteFilter resource.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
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
              properties: { id: { type: 'string', description: 'Resource ID.' } },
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
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  peerExpressRouteCircuitPeering: {
                    description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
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
                        enum: [ 'Connected', 'Connecting', 'Disconnected' ],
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
                    enum: [ 'Connected', 'Connecting', 'Disconnected' ],
                    'x-ms-enum': {
                      name: 'CircuitConnectionStatus',
                      modelAsString: true
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the express route circuit connection resource.',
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
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  peerExpressRouteCircuitPeering: {
                    description: 'Reference to Express Route Circuit Private Peering Resource of the peered circuit.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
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
                    enum: [ 'Connected', 'Connecting', 'Disconnected' ],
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
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/expressRouteCircuit.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Network/VirtualHub.md
var frontmatter = {
	"id": "VirtualHub",
	"title": "VirtualHub"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VirtualHubPut",
			"id": "virtual-hub-put",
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
var contentHtml = `<h1 id="virtual-hub">VirtualHub</h1>
<p>Provides a <strong>VirtualHub</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="virtual-hub-put">VirtualHubPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualHub&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualHub&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: { key1: &quot;value1&quot; },
      properties: {
        virtualWan: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualWans/virtualWan1&quot;,
        },
        addressPrefix: &quot;10.168.0.0/24&quot;,
        sku: &quot;Basic&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualWan: &quot;myVirtualWan&quot;,
      vpnGateway: &quot;myVpnGateway&quot;,
      p2sVpnGateway: &quot;myP2sVpnGateway&quot;,
      expressRouteGateway: &quot;myExpressRouteGateway&quot;,
      azureFirewall: &quot;myAzureFirewall&quot;,
      securityPartnerProvider: &quot;mySecurityPartnerProvider&quot;,
      virtualHubRouteTableV2s: [&quot;myVirtualHubRouteTableV2&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualHub"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualHub"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualWan</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualWans/virtualWan1"</span>,
        },
        <span class="hljs-attr">addressPrefix</span>: <span class="hljs-string">"10.168.0.0/24"</span>,
        <span class="hljs-attr">sku</span>: <span class="hljs-string">"Basic"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualWan</span>: <span class="hljs-string">"myVirtualWan"</span>,
      <span class="hljs-attr">vpnGateway</span>: <span class="hljs-string">"myVpnGateway"</span>,
      <span class="hljs-attr">p2sVpnGateway</span>: <span class="hljs-string">"myP2sVpnGateway"</span>,
      <span class="hljs-attr">expressRouteGateway</span>: <span class="hljs-string">"myExpressRouteGateway"</span>,
      <span class="hljs-attr">azureFirewall</span>: <span class="hljs-string">"myAzureFirewall"</span>,
      <span class="hljs-attr">securityPartnerProvider</span>: <span class="hljs-string">"mySecurityPartnerProvider"</span>,
      <span class="hljs-attr">virtualHubRouteTableV2s</span>: [<span class="hljs-string">"myVirtualHubRouteTableV2"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualWan.md">VirtualWan</a></li>
<li><a href="../Network/VpnGateway.md">VpnGateway</a></li>
<li><a href="../Network/P2sVpnGateway.md">P2sVpnGateway</a></li>
<li><a href="../Network/ExpressRouteGateway.md">ExpressRouteGateway</a></li>
<li><a href="../Network/AzureFirewall.md">AzureFirewall</a></li>
<li><a href="../Network/SecurityPartnerProvider.md">SecurityPartnerProvider</a></li>
<li><a href="../Network/VirtualHubRouteTableV2.md">VirtualHubRouteTableV2</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual hub.',
      properties: {
        virtualWan: {
          description: 'The VirtualWAN to which the VirtualHub belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        vpnGateway: {
          description: 'The VpnGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        p2SVpnGateway: {
          description: 'The P2SVpnGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        expressRouteGateway: {
          description: 'The expressRouteGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        azureFirewall: {
          description: 'The azureFirewall associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        securityPartnerProvider: {
          description: 'The securityPartnerProvider associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        addressPrefix: {
          type: 'string',
          description: 'Address-prefix for this VirtualHub.'
        },
        routeTable: {
          description: 'The routeTable associated with this virtual hub.',
          properties: {
            routes: {
              type: 'array',
              description: 'List of all routes.',
              items: {
                properties: {
                  addressPrefixes: {
                    type: 'array',
                    description: 'List of all addressPrefixes.',
                    items: { type: 'string' }
                  },
                  nextHopIpAddress: {
                    type: 'string',
                    description: 'NextHop ip address.'
                  }
                },
                description: 'VirtualHub route.'
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual hub resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        securityProviderName: { type: 'string', description: 'The Security Provider name.' },
        virtualHubRouteTableV2s: {
          type: 'array',
          description: 'List of all virtual hub route table v2s associated with this VirtualHub.',
          items: {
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
                        nextHopType: {
                          type: 'string',
                          description: 'The type of next hops.'
                        },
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
        },
        sku: { type: 'string', description: 'The sku of this VirtualHub.' },
        routingState: {
          description: 'The routing state.',
          type: 'string',
          readOnly: true,
          enum: [ 'None', 'Provisioned', 'Provisioning', 'Failed' ],
          'x-ms-enum': { name: 'RoutingState', modelAsString: true }
        },
        bgpConnections: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Bgp Connections.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        ipConfigurations: {
          type: 'array',
          readOnly: true,
          description: 'List of references to IpConfigurations.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        virtualRouterAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualRouter ASN.'
        },
        virtualRouterIps: {
          type: 'array',
          readOnly: false,
          description: 'VirtualRouter IPs.',
          items: { type: 'string' }
        },
        allowBranchToBranchTraffic: {
          type: 'boolean',
          readOnly: false,
          description: 'Flag to control transit for VirtualRouter hub.'
        },
        preferredRoutingGateway: {
          description: 'The preferred gateway to route on-prem traffic',
          type: 'string',
          enum: [ 'ExpressRoute', 'VpnGateway', 'None' ],
          'x-ms-enum': { name: 'PreferredRoutingGateway', modelAsString: true }
        },
        hubRoutingPreference: {
          description: 'The hubRoutingPreference of this VirtualHub.',
          type: 'string',
          enum: [ 'ExpressRoute', 'VpnGateway', 'ASPath' ],
          'x-ms-enum': { name: 'HubRoutingPreference', modelAsString: true }
        },
        virtualRouterAutoScaleConfiguration: {
          description: 'The VirtualHub Router autoscale configuration.',
          type: 'object',
          properties: {
            minCapacity: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              description: 'The minimum number of scale units for VirtualHub Router.'
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    kind: {
      readOnly: true,
      type: 'string',
      description: 'Kind of service virtual hub. This is metadata used for the Azure portal experience for Route Server.'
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
  description: 'VirtualHub Resource.'
}
" style="position: relative;">{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual hub.',
      properties: {
        virtualWan: {
          description: 'The VirtualWAN to which the VirtualHub belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        vpnGateway: {
          description: 'The VpnGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        p2SVpnGateway: {
          description: 'The P2SVpnGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        expressRouteGateway: {
          description: 'The expressRouteGateway associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        azureFirewall: {
          description: 'The azureFirewall associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        securityPartnerProvider: {
          description: 'The securityPartnerProvider associated with this VirtualHub.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        addressPrefix: {
          type: 'string',
          description: 'Address-prefix for this VirtualHub.'
        },
        routeTable: {
          description: 'The routeTable associated with this virtual hub.',
          properties: {
            routes: {
              type: 'array',
              description: 'List of all routes.',
              items: {
                properties: {
                  addressPrefixes: {
                    type: 'array',
                    description: 'List of all addressPrefixes.',
                    items: { type: 'string' }
                  },
                  nextHopIpAddress: {
                    type: 'string',
                    description: 'NextHop ip address.'
                  }
                },
                description: 'VirtualHub route.'
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual hub resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        securityProviderName: { type: 'string', description: 'The Security Provider name.' },
        virtualHubRouteTableV2s: {
          type: 'array',
          description: 'List of all virtual hub route table v2s associated with this VirtualHub.',
          items: {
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
                        nextHopType: {
                          type: 'string',
                          description: 'The type of next hops.'
                        },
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
        },
        sku: { type: 'string', description: 'The sku of this VirtualHub.' },
        routingState: {
          description: 'The routing state.',
          type: 'string',
          readOnly: true,
          enum: [ 'None', 'Provisioned', 'Provisioning', 'Failed' ],
          'x-ms-enum': { name: 'RoutingState', modelAsString: true }
        },
        bgpConnections: {
          type: 'array',
          readOnly: true,
          description: 'List of references to Bgp Connections.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        ipConfigurations: {
          type: 'array',
          readOnly: true,
          description: 'List of references to IpConfigurations.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        virtualRouterAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualRouter ASN.'
        },
        virtualRouterIps: {
          type: 'array',
          readOnly: false,
          description: 'VirtualRouter IPs.',
          items: { type: 'string' }
        },
        allowBranchToBranchTraffic: {
          type: 'boolean',
          readOnly: false,
          description: 'Flag to control transit for VirtualRouter hub.'
        },
        preferredRoutingGateway: {
          description: 'The preferred gateway to route on-prem traffic',
          type: 'string',
          enum: [ 'ExpressRoute', 'VpnGateway', 'None' ],
          'x-ms-enum': { name: 'PreferredRoutingGateway', modelAsString: true }
        },
        hubRoutingPreference: {
          description: 'The hubRoutingPreference of this VirtualHub.',
          type: 'string',
          enum: [ 'ExpressRoute', 'VpnGateway', 'ASPath' ],
          'x-ms-enum': { name: 'HubRoutingPreference', modelAsString: true }
        },
        virtualRouterAutoScaleConfiguration: {
          description: 'The VirtualHub Router autoscale configuration.',
          type: 'object',
          properties: {
            minCapacity: {
              type: 'integer',
              format: 'int32',
              minimum: 0,
              description: 'The minimum number of scale units for VirtualHub Router.'
            }
          }
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    kind: {
      readOnly: true,
      type: 'string',
      description: 'Kind of service virtual hub. This is metadata used for the Azure portal experience for Route Server.'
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
  description: 'VirtualHub Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

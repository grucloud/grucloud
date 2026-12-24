// docs/Providers/Azure/resources/Network/P2sVpnGateway.md
var frontmatter = {
	"id": "P2sVpnGateway",
	"title": "P2sVpnGateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "P2SVpnGatewayPut",
			"id": "p2-s-vpn-gateway-put",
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
var contentHtml = `<h1 id="p2s-vpn-gateway">P2sVpnGateway</h1>
<p>Provides a <strong>P2sVpnGateway</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="p2-s-vpn-gateway-put">P2SVpnGatewayPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;P2sVpnGateway&quot;,
    group: &quot;Network&quot;,
    name: &quot;myP2sVpnGateway&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: { key1: &quot;value1&quot; },
      properties: {
        virtualHub: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1&quot;,
        },
        vpnServerConfiguration: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnServerConfigurations/vpnServerConfiguration1&quot;,
        },
        p2SConnectionConfigurations: [
          {
            name: &quot;P2SConnectionConfig1&quot;,
            id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/p2sVpnGateways/p2sVpnGateway1/p2sConnectionConfigurations/P2SConnectionConfig1&quot;,
            properties: {
              vpnClientAddressPool: { addressPrefixes: [&quot;101.3.0.0/16&quot;] },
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
                    {
                      id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable2&quot;,
                    },
                    {
                      id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable3&quot;,
                    },
                  ],
                },
                vnetRoutes: { staticRoutes: [] },
              },
            },
          },
        ],
        vpnGatewayScaleUnit: 1,
        customDnsServers: [&quot;1.1.1.1&quot;, &quot;2.2.2.2&quot;],
        isRoutingPreferenceInternet: false,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualHub: &quot;myVirtualHub&quot;,
      routeTables: [&quot;myRouteTable&quot;],
      vpnServerConfiguration: &quot;myVpnServerConfiguration&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"P2sVpnGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myP2sVpnGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualHub</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1"</span>,
        },
        <span class="hljs-attr">vpnServerConfiguration</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnServerConfigurations/vpnServerConfiguration1"</span>,
        },
        <span class="hljs-attr">p2SConnectionConfigurations</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"P2SConnectionConfig1"</span>,
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/p2sVpnGateways/p2sVpnGateway1/p2sConnectionConfigurations/P2SConnectionConfig1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">vpnClientAddressPool</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"101.3.0.0/16"</span>] },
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
                    {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable2"</span>,
                    },
                    {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1/hubRouteTables/hubRouteTable3"</span>,
                    },
                  ],
                },
                <span class="hljs-attr">vnetRoutes</span>: { <span class="hljs-attr">staticRoutes</span>: [] },
              },
            },
          },
        ],
        <span class="hljs-attr">vpnGatewayScaleUnit</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">customDnsServers</span>: [<span class="hljs-string">"1.1.1.1"</span>, <span class="hljs-string">"2.2.2.2"</span>],
        <span class="hljs-attr">isRoutingPreferenceInternet</span>: <span class="hljs-literal">false</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">routeTables</span>: [<span class="hljs-string">"myRouteTable"</span>],
      <span class="hljs-attr">vpnServerConfiguration</span>: <span class="hljs-string">"myVpnServerConfiguration"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
<li><a href="../Network/VpnServerConfiguration.md">VpnServerConfiguration</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the P2SVpnGateway.',
      properties: {
        virtualHub: {
          description: 'The VirtualHub to which the gateway belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        p2SConnectionConfigurations: {
          type: 'array',
          description: 'List of all p2s connection configurations of the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the P2S connection configuration.',
                properties: {
                  vpnClientAddressPool: {
                    description: 'The reference to the address space resource which represents Address space for P2S VpnClient.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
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
                  },
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.'
                  },
                  configurationPolicyGroupAssociations: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.'
                  },
                  previousConfigurationPolicyGroupAssociations: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      type: 'object',
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the VpnServerConfigurationPolicyGroup.',
                          type: 'object',
                          properties: {
                            isDefault: {
                              type: 'boolean',
                              description: 'Shows if this is a Default VpnServerConfigurationPolicyGroup or not.'
                            },
                            priority: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Priority for VpnServerConfigurationPolicyGroup.'
                            },
                            policyMembers: {
                              type: 'array',
                              items: {
                                properties: {
                                  name: {
                                    type: 'string',
                                    description: 'Name of the VpnServerConfigurationPolicyGroupMember.'
                                  },
                                  attributeType: {
                                    type: 'string',
                                    description: 'The Vpn Policy member attribute type.',
                                    enum: [
                                      'CertificateGroupId',
                                      'AADGroupId',
                                      'RadiusAzureGroupId'
                                    ],
                                    'x-ms-enum': {
                                      name: 'VpnPolicyMemberAttributeType',
                                      modelAsString: true
                                    }
                                  },
                                  attributeValue: {
                                    type: 'string',
                                    description: 'The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.'
                                  }
                                },
                                description: 'VpnServerConfiguration PolicyGroup member',
                                type: 'object'
                              },
                              description: 'Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.',
                              'x-ms-identifiers': []
                            },
                            p2SConnectionConfigurations: {
                              type: 'array',
                              readOnly: true,
                              items: {
                                properties: {
                                  id: {
                                    type: 'string',
                                    description: 'Resource ID.'
                                  }
                                },
                                description: 'Reference to another subresource.',
                                'x-ms-azure-resource': true
                              },
                              description: 'List of references to P2SConnectionConfigurations.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the VpnServerConfigurationPolicyGroup resource.',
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
                        etag: {
                          type: 'string',
                          readOnly: true,
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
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
                      description: 'VpnServerConfigurationPolicyGroup Resource.'
                    },
                    description: 'List of previous Configuration Policy Groups that this P2SConnectionConfiguration was attached to.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the P2SConnectionConfiguration resource.',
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
            description: 'P2SConnectionConfiguration Resource.'
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the P2S VPN gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        vpnGatewayScaleUnit: {
          type: 'integer',
          format: 'int32',
          description: 'The scale unit for this p2s vpn gateway.'
        },
        vpnServerConfiguration: {
          description: 'The VpnServerConfiguration to which the p2sVpnGateway is attached to.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        vpnClientConnectionHealth: {
          readOnly: true,
          description: &quot;All P2S VPN clients' connection health status.&quot;,
          properties: {
            totalIngressBytesTransferred: {
              readOnly: true,
              type: 'integer',
              format: 'int64',
              description: 'Total of the Ingress Bytes Transferred in this P2S Vpn connection.'
            },
            totalEgressBytesTransferred: {
              readOnly: true,
              type: 'integer',
              format: 'int64',
              description: 'Total of the Egress Bytes Transferred in this connection.'
            },
            vpnClientConnectionsCount: {
              type: 'integer',
              format: 'int32',
              description: 'The total of p2s vpn clients connected at this time to this P2SVpnGateway.'
            },
            allocatedIpAddresses: {
              type: 'array',
              items: { type: 'string' },
              description: 'List of allocated ip addresses to the connected p2s vpn clients.'
            }
          }
        },
        customDnsServers: {
          type: 'array',
          description: 'List of all customer specified DNS servers IP addresses.',
          items: { type: 'string' }
        },
        isRoutingPreferenceInternet: {
          type: 'boolean',
          description: 'Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.'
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
  description: 'P2SVpnGateway Resource.'
}
" style="position: relative;">{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the P2SVpnGateway.',
      properties: {
        virtualHub: {
          description: 'The VirtualHub to which the gateway belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        p2SConnectionConfigurations: {
          type: 'array',
          description: 'List of all p2s connection configurations of the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the P2S connection configuration.',
                properties: {
                  vpnClientAddressPool: {
                    description: 'The reference to the address space resource which represents Address space for P2S VpnClient.',
                    properties: {
                      addressPrefixes: {
                        type: 'array',
                        items: { type: 'string' },
                        description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
                      }
                    }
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
                  },
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.'
                  },
                  configurationPolicyGroupAssociations: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.'
                  },
                  previousConfigurationPolicyGroupAssociations: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      type: 'object',
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the VpnServerConfigurationPolicyGroup.',
                          type: 'object',
                          properties: {
                            isDefault: {
                              type: 'boolean',
                              description: 'Shows if this is a Default VpnServerConfigurationPolicyGroup or not.'
                            },
                            priority: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Priority for VpnServerConfigurationPolicyGroup.'
                            },
                            policyMembers: {
                              type: 'array',
                              items: {
                                properties: {
                                  name: {
                                    type: 'string',
                                    description: 'Name of the VpnServerConfigurationPolicyGroupMember.'
                                  },
                                  attributeType: {
                                    type: 'string',
                                    description: 'The Vpn Policy member attribute type.',
                                    enum: [
                                      'CertificateGroupId',
                                      'AADGroupId',
                                      'RadiusAzureGroupId'
                                    ],
                                    'x-ms-enum': {
                                      name: 'VpnPolicyMemberAttributeType',
                                      modelAsString: true
                                    }
                                  },
                                  attributeValue: {
                                    type: 'string',
                                    description: 'The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.'
                                  }
                                },
                                description: 'VpnServerConfiguration PolicyGroup member',
                                type: 'object'
                              },
                              description: 'Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.',
                              'x-ms-identifiers': []
                            },
                            p2SConnectionConfigurations: {
                              type: 'array',
                              readOnly: true,
                              items: {
                                properties: {
                                  id: {
                                    type: 'string',
                                    description: 'Resource ID.'
                                  }
                                },
                                description: 'Reference to another subresource.',
                                'x-ms-azure-resource': true
                              },
                              description: 'List of references to P2SConnectionConfigurations.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the VpnServerConfigurationPolicyGroup resource.',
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
                        etag: {
                          type: 'string',
                          readOnly: true,
                          description: 'A unique read-only string that changes whenever the resource is updated.'
                        },
                        name: {
                          type: 'string',
                          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
                        },
                        type: {
                          readOnly: true,
                          type: 'string',
                          description: 'Resource type.'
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
                      description: 'VpnServerConfigurationPolicyGroup Resource.'
                    },
                    description: 'List of previous Configuration Policy Groups that this P2SConnectionConfiguration was attached to.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the P2SConnectionConfiguration resource.',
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
            description: 'P2SConnectionConfiguration Resource.'
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the P2S VPN gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        vpnGatewayScaleUnit: {
          type: 'integer',
          format: 'int32',
          description: 'The scale unit for this p2s vpn gateway.'
        },
        vpnServerConfiguration: {
          description: 'The VpnServerConfiguration to which the p2sVpnGateway is attached to.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        vpnClientConnectionHealth: {
          readOnly: true,
          description: "All P2S VPN clients' connection health status.",
          properties: {
            totalIngressBytesTransferred: {
              readOnly: true,
              type: 'integer',
              format: 'int64',
              description: 'Total of the Ingress Bytes Transferred in this P2S Vpn connection.'
            },
            totalEgressBytesTransferred: {
              readOnly: true,
              type: 'integer',
              format: 'int64',
              description: 'Total of the Egress Bytes Transferred in this connection.'
            },
            vpnClientConnectionsCount: {
              type: 'integer',
              format: 'int32',
              description: 'The total of p2s vpn clients connected at this time to this P2SVpnGateway.'
            },
            allocatedIpAddresses: {
              type: 'array',
              items: { type: 'string' },
              description: 'List of allocated ip addresses to the connected p2s vpn clients.'
            }
          }
        },
        customDnsServers: {
          type: 'array',
          description: 'List of all customer specified DNS servers IP addresses.',
          items: { type: 'string' }
        },
        isRoutingPreferenceInternet: {
          type: 'boolean',
          description: 'Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.'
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
  description: 'P2SVpnGateway Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

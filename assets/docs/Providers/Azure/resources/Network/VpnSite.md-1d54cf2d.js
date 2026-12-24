// docs/Providers/Azure/resources/Network/VpnSite.md
var frontmatter = {
	"id": "VpnSite",
	"title": "VpnSite"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VpnSiteCreate",
			"id": "vpn-site-create",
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
var contentHtml = `<h1 id="vpn-site">VpnSite</h1>
<p>Provides a <strong>VpnSite</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="vpn-site-create">VpnSiteCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnSite&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVpnSite&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      location: &quot;West US&quot;,
      properties: {
        virtualWan: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualWANs/wan1&quot;,
        },
        addressSpace: { addressPrefixes: [&quot;10.0.0.0/16&quot;] },
        isSecuritySite: false,
        vpnSiteLinks: [
          {
            name: &quot;vpnSiteLink1&quot;,
            properties: {
              ipAddress: &quot;50.50.50.56&quot;,
              fqdn: &quot;link1.vpnsite1.contoso.com&quot;,
              linkProperties: {
                linkProviderName: &quot;vendor1&quot;,
                linkSpeedInMbps: 0,
              },
              bgpProperties: { bgpPeeringAddress: &quot;192.168.0.0&quot;, asn: 1234 },
            },
          },
        ],
        o365Policy: {
          breakOutCategories: { allow: true, optimize: true, default: false },
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualWan: &quot;myVirtualWan&quot;,
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnSite"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVpnSite"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualWan</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualWANs/wan1"</span>,
        },
        <span class="hljs-attr">addressSpace</span>: { <span class="hljs-attr">addressPrefixes</span>: [<span class="hljs-string">"10.0.0.0/16"</span>] },
        <span class="hljs-attr">isSecuritySite</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">vpnSiteLinks</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vpnSiteLink1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">ipAddress</span>: <span class="hljs-string">"50.50.50.56"</span>,
              <span class="hljs-attr">fqdn</span>: <span class="hljs-string">"link1.vpnsite1.contoso.com"</span>,
              <span class="hljs-attr">linkProperties</span>: {
                <span class="hljs-attr">linkProviderName</span>: <span class="hljs-string">"vendor1"</span>,
                <span class="hljs-attr">linkSpeedInMbps</span>: <span class="hljs-number">0</span>,
              },
              <span class="hljs-attr">bgpProperties</span>: { <span class="hljs-attr">bgpPeeringAddress</span>: <span class="hljs-string">"192.168.0.0"</span>, <span class="hljs-attr">asn</span>: <span class="hljs-number">1234</span> },
            },
          },
        ],
        <span class="hljs-attr">o365Policy</span>: {
          <span class="hljs-attr">breakOutCategories</span>: { <span class="hljs-attr">allow</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">optimize</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">default</span>: <span class="hljs-literal">false</span> },
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualWan</span>: <span class="hljs-string">"myVirtualWan"</span>,
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualWan.md">VirtualWan</a></li>
<li><a href="../Network/VirtualHubIpConfiguration.md">VirtualHubIpConfiguration</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VPN site.',
      properties: {
        virtualWan: {
          description: 'The VirtualWAN to which the vpnSite belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        deviceProperties: {
          description: 'The device properties.',
          properties: {
            deviceVendor: {
              type: 'string',
              description: 'Name of the device Vendor.'
            },
            deviceModel: { type: 'string', description: 'Model of the device.' },
            linkSpeedInMbps: {
              type: 'integer',
              format: 'int32',
              description: 'Link speed.'
            }
          }
        },
        ipAddress: {
          type: 'string',
          description: 'The ip-address for the vpn-site.'
        },
        siteKey: {
          type: 'string',
          description: 'The key for vpn-site that can be used for connections.'
        },
        addressSpace: {
          description: 'The AddressSpace that contains an array of IP address ranges.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        bgpProperties: {
          description: 'The set of bgp properties.',
          properties: {
            asn: {
              type: 'integer',
              format: 'int64',
              minimum: 0,
              maximum: 4294967295,
              description: &quot;The BGP speaker's ASN.&quot;
            },
            bgpPeeringAddress: {
              type: 'string',
              description: 'The BGP peering address and BGP identifier of this BGP speaker.'
            },
            peerWeight: {
              type: 'integer',
              format: 'int32',
              description: 'The weight added to routes learned from this BGP speaker.'
            },
            bgpPeeringAddresses: {
              type: 'array',
              items: {
                properties: {
                  ipconfigurationId: {
                    type: 'string',
                    description: 'The ID of IP configuration which belongs to gateway.'
                  },
                  defaultBgpIpAddresses: {
                    readOnly: true,
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of default BGP peering addresses which belong to IP configuration.'
                  },
                  customBgpIpAddresses: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of custom BGP peering addresses which belong to IP configuration.'
                  },
                  tunnelIpAddresses: {
                    readOnly: true,
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of tunnel public IP addresses which belong to IP configuration.'
                  }
                },
                description: 'Properties of IPConfigurationBgpPeeringAddress.'
              },
              description: 'BGP peering address with IP configuration ID for virtual network gateway.'
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the VPN site resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        isSecuritySite: { type: 'boolean', description: 'IsSecuritySite flag.' },
        vpnSiteLinks: {
          type: 'array',
          description: 'List of all vpn site links.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VPN site link.',
                properties: {
                  linkProperties: {
                    description: 'The link provider properties.',
                    properties: {
                      linkProviderName: {
                        type: 'string',
                        description: 'Name of the link provider.'
                      },
                      linkSpeedInMbps: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Link speed.'
                      }
                    }
                  },
                  ipAddress: {
                    type: 'string',
                    description: 'The ip-address for the vpn-site-link.'
                  },
                  fqdn: {
                    type: 'string',
                    description: 'FQDN of vpn-site-link.'
                  },
                  bgpProperties: {
                    description: 'The set of bgp properties.',
                    properties: {
                      asn: {
                        type: 'integer',
                        format: 'int64',
                        description: &quot;The BGP speaker's ASN.&quot;
                      },
                      bgpPeeringAddress: {
                        type: 'string',
                        description: 'The BGP peering address and BGP identifier of this BGP speaker.'
                      }
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the VPN site link resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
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
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'VpnSiteLink Resource.'
          }
        },
        o365Policy: {
          readOnly: false,
          description: 'Office365 Policy.',
          properties: {
            breakOutCategories: {
              readOnly: false,
              description: 'Office365 breakout categories.',
              properties: {
                allow: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control allow category.'
                },
                optimize: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control optimize category.'
                },
                default: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control default category.'
                }
              }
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
  description: 'VpnSite Resource.'
}
" style="position: relative;">{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VPN site.',
      properties: {
        virtualWan: {
          description: 'The VirtualWAN to which the vpnSite belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        deviceProperties: {
          description: 'The device properties.',
          properties: {
            deviceVendor: {
              type: 'string',
              description: 'Name of the device Vendor.'
            },
            deviceModel: { type: 'string', description: 'Model of the device.' },
            linkSpeedInMbps: {
              type: 'integer',
              format: 'int32',
              description: 'Link speed.'
            }
          }
        },
        ipAddress: {
          type: 'string',
          description: 'The ip-address for the vpn-site.'
        },
        siteKey: {
          type: 'string',
          description: 'The key for vpn-site that can be used for connections.'
        },
        addressSpace: {
          description: 'The AddressSpace that contains an array of IP address ranges.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        bgpProperties: {
          description: 'The set of bgp properties.',
          properties: {
            asn: {
              type: 'integer',
              format: 'int64',
              minimum: 0,
              maximum: 4294967295,
              description: "The BGP speaker's ASN."
            },
            bgpPeeringAddress: {
              type: 'string',
              description: 'The BGP peering address and BGP identifier of this BGP speaker.'
            },
            peerWeight: {
              type: 'integer',
              format: 'int32',
              description: 'The weight added to routes learned from this BGP speaker.'
            },
            bgpPeeringAddresses: {
              type: 'array',
              items: {
                properties: {
                  ipconfigurationId: {
                    type: 'string',
                    description: 'The ID of IP configuration which belongs to gateway.'
                  },
                  defaultBgpIpAddresses: {
                    readOnly: true,
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of default BGP peering addresses which belong to IP configuration.'
                  },
                  customBgpIpAddresses: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of custom BGP peering addresses which belong to IP configuration.'
                  },
                  tunnelIpAddresses: {
                    readOnly: true,
                    type: 'array',
                    items: { type: 'string' },
                    description: 'The list of tunnel public IP addresses which belong to IP configuration.'
                  }
                },
                description: 'Properties of IPConfigurationBgpPeeringAddress.'
              },
              description: 'BGP peering address with IP configuration ID for virtual network gateway.'
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the VPN site resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        isSecuritySite: { type: 'boolean', description: 'IsSecuritySite flag.' },
        vpnSiteLinks: {
          type: 'array',
          description: 'List of all vpn site links.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VPN site link.',
                properties: {
                  linkProperties: {
                    description: 'The link provider properties.',
                    properties: {
                      linkProviderName: {
                        type: 'string',
                        description: 'Name of the link provider.'
                      },
                      linkSpeedInMbps: {
                        type: 'integer',
                        format: 'int32',
                        description: 'Link speed.'
                      }
                    }
                  },
                  ipAddress: {
                    type: 'string',
                    description: 'The ip-address for the vpn-site-link.'
                  },
                  fqdn: {
                    type: 'string',
                    description: 'FQDN of vpn-site-link.'
                  },
                  bgpProperties: {
                    description: 'The set of bgp properties.',
                    properties: {
                      asn: {
                        type: 'integer',
                        format: 'int64',
                        description: "The BGP speaker's ASN."
                      },
                      bgpPeeringAddress: {
                        type: 'string',
                        description: 'The BGP peering address and BGP identifier of this BGP speaker.'
                      }
                    }
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the VPN site link resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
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
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'VpnSiteLink Resource.'
          }
        },
        o365Policy: {
          readOnly: false,
          description: 'Office365 Policy.',
          properties: {
            breakOutCategories: {
              readOnly: false,
              description: 'Office365 breakout categories.',
              properties: {
                allow: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control allow category.'
                },
                optimize: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control optimize category.'
                },
                default: {
                  type: 'boolean',
                  readOnly: false,
                  description: 'Flag to control default category.'
                }
              }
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
  description: 'VpnSite Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

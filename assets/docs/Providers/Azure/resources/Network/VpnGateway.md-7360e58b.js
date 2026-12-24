// docs/Providers/Azure/resources/Network/VpnGateway.md
var frontmatter = {
	"id": "VpnGateway",
	"title": "VpnGateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "VpnGatewayPut",
			"id": "vpn-gateway-put",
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
var contentHtml = `<h1 id="vpn-gateway">VpnGateway</h1>
<p>Provides a <strong>VpnGateway</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="vpn-gateway-put">VpnGatewayPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VpnGateway&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVpnGateway&quot;,
    properties: () => ({
      location: &quot;westcentralus&quot;,
      tags: { key1: &quot;value1&quot; },
      properties: {
        virtualHub: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1&quot;,
        },
        connections: [
          {
            name: &quot;vpnConnection1&quot;,
            properties: {
              remoteVpnSite: {
                id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnSites/vpnSite1&quot;,
              },
              vpnLinkConnections: [
                {
                  name: &quot;Connection-Link1&quot;,
                  properties: {
                    vpnSiteLink: {
                      id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnSites/vpnSite1/vpnSiteLinks/siteLink1&quot;,
                    },
                    connectionBandwidth: 200,
                    vpnConnectionProtocolType: &quot;IKEv2&quot;,
                    sharedKey: &quot;key&quot;,
                    egressNatRules: [
                      {
                        id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnGateways/gateway1/natRules/nat03&quot;,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
        bgpSettings: {
          asn: 65515,
          peerWeight: 0,
          bgpPeeringAddresses: [
            {
              ipconfigurationId: &quot;Instance0&quot;,
              customBgpIpAddresses: [&quot;169.254.21.5&quot;],
            },
            {
              ipconfigurationId: &quot;Instance1&quot;,
              customBgpIpAddresses: [&quot;169.254.21.10&quot;],
            },
          ],
        },
        natRules: [
          {
            name: &quot;nat03&quot;,
            properties: {
              type: &quot;Static&quot;,
              mode: &quot;EgressSnat&quot;,
              internalMappings: [{ addressSpace: &quot;0.0.0.0/26&quot; }],
              externalMappings: [{ addressSpace: &quot;192.168.0.0/26&quot; }],
              ipConfigurationId: &quot;&quot;,
            },
          },
        ],
        isRoutingPreferenceInternet: false,
        enableBgpRouteTranslationForNat: false,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualHub: &quot;myVirtualHub&quot;,
      connections: [&quot;myConnection&quot;],
      vpnSites: [&quot;myVpnSite&quot;],
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      natRules: [&quot;myNatRule&quot;],
      routeTables: [&quot;myRouteTable&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VpnGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVpnGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westcentralus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualHub</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/virtualHub1"</span>,
        },
        <span class="hljs-attr">connections</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"vpnConnection1"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">remoteVpnSite</span>: {
                <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnSites/vpnSite1"</span>,
              },
              <span class="hljs-attr">vpnLinkConnections</span>: [
                {
                  <span class="hljs-attr">name</span>: <span class="hljs-string">"Connection-Link1"</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">vpnSiteLink</span>: {
                      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnSites/vpnSite1/vpnSiteLinks/siteLink1"</span>,
                    },
                    <span class="hljs-attr">connectionBandwidth</span>: <span class="hljs-number">200</span>,
                    <span class="hljs-attr">vpnConnectionProtocolType</span>: <span class="hljs-string">"IKEv2"</span>,
                    <span class="hljs-attr">sharedKey</span>: <span class="hljs-string">"key"</span>,
                    <span class="hljs-attr">egressNatRules</span>: [
                      {
                        <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/vpnGateways/gateway1/natRules/nat03"</span>,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
        <span class="hljs-attr">bgpSettings</span>: {
          <span class="hljs-attr">asn</span>: <span class="hljs-number">65515</span>,
          <span class="hljs-attr">peerWeight</span>: <span class="hljs-number">0</span>,
          <span class="hljs-attr">bgpPeeringAddresses</span>: [
            {
              <span class="hljs-attr">ipconfigurationId</span>: <span class="hljs-string">"Instance0"</span>,
              <span class="hljs-attr">customBgpIpAddresses</span>: [<span class="hljs-string">"169.254.21.5"</span>],
            },
            {
              <span class="hljs-attr">ipconfigurationId</span>: <span class="hljs-string">"Instance1"</span>,
              <span class="hljs-attr">customBgpIpAddresses</span>: [<span class="hljs-string">"169.254.21.10"</span>],
            },
          ],
        },
        <span class="hljs-attr">natRules</span>: [
          {
            <span class="hljs-attr">name</span>: <span class="hljs-string">"nat03"</span>,
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">"Static"</span>,
              <span class="hljs-attr">mode</span>: <span class="hljs-string">"EgressSnat"</span>,
              <span class="hljs-attr">internalMappings</span>: [{ <span class="hljs-attr">addressSpace</span>: <span class="hljs-string">"0.0.0.0/26"</span> }],
              <span class="hljs-attr">externalMappings</span>: [{ <span class="hljs-attr">addressSpace</span>: <span class="hljs-string">"192.168.0.0/26"</span> }],
              <span class="hljs-attr">ipConfigurationId</span>: <span class="hljs-string">""</span>,
            },
          },
        ],
        <span class="hljs-attr">isRoutingPreferenceInternet</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">enableBgpRouteTranslationForNat</span>: <span class="hljs-literal">false</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
      <span class="hljs-attr">connections</span>: [<span class="hljs-string">"myConnection"</span>],
      <span class="hljs-attr">vpnSites</span>: [<span class="hljs-string">"myVpnSite"</span>],
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">natRules</span>: [<span class="hljs-string">"myNatRule"</span>],
      <span class="hljs-attr">routeTables</span>: [<span class="hljs-string">"myRouteTable"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
<li><a href="../Web/Connection.md">Connection</a></li>
<li><a href="../Network/VpnSite.md">VpnSite</a></li>
<li><a href="../Network/VirtualHubIpConfiguration.md">VirtualHubIpConfiguration</a></li>
<li><a href="../Network/NatRule.md">NatRule</a></li>
<li><a href="../Network/RouteTable.md">RouteTable</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VPN gateway.',
      properties: {
        virtualHub: {
          description: 'The VirtualHub to which the gateway belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        connections: {
          type: 'array',
          description: 'List of all vpn connections to the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VPN connection.',
                properties: {
                  remoteVpnSite: {
                    description: 'Id of the connected vpn site.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  routingWeight: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Routing weight for vpn connection.'
                  },
                  dpdTimeoutSeconds: {
                    type: 'integer',
                    format: 'int32',
                    description: 'DPD timeout in seconds for vpn connection.'
                  },
                  connectionStatus: {
                    description: 'The connection status.',
                    type: 'string',
                    readOnly: true,
                    enum: [
                      'Unknown',
                      'Connecting',
                      'Connected',
                      'NotConnected'
                    ],
                    'x-ms-enum': {
                      name: 'VpnConnectionStatus',
                      modelAsString: true
                    }
                  },
                  vpnConnectionProtocolType: {
                    description: 'Connection protocol used for this connection.',
                    type: 'string',
                    enum: [ 'IKEv2', 'IKEv1' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkGatewayConnectionProtocol',
                      modelAsString: true
                    }
                  },
                  ingressBytesTransferred: {
                    type: 'integer',
                    format: 'int64',
                    readOnly: true,
                    description: 'Ingress bytes transferred.'
                  },
                  egressBytesTransferred: {
                    type: 'integer',
                    format: 'int64',
                    readOnly: true,
                    description: 'Egress bytes transferred.'
                  },
                  connectionBandwidth: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Expected bandwidth in MBPS.'
                  },
                  sharedKey: {
                    type: 'string',
                    description: 'SharedKey for the vpn connection.'
                  },
                  enableBgp: { type: 'boolean', description: 'EnableBgp flag.' },
                  usePolicyBasedTrafficSelectors: {
                    type: 'boolean',
                    description: 'Enable policy-based traffic selectors.'
                  },
                  ipsecPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        saLifeTimeSeconds: {
                          type: 'integer',
                          format: 'int32',
                          description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.'
                        },
                        saDataSizeKilobytes: {
                          type: 'integer',
                          format: 'int32',
                          description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.'
                        },
                        ipsecEncryption: {
                          description: 'The IPSec encryption algorithm (IKE phase 1).',
                          type: 'string',
                          enum: [
                            'None',      'DES',
                            'DES3',      'AES128',
                            'AES192',    'AES256',
                            'GCMAES128', 'GCMAES192',
                            'GCMAES256'
                          ],
                          'x-ms-enum': {
                            name: 'IpsecEncryption',
                            modelAsString: true
                          }
                        },
                        ipsecIntegrity: {
                          description: 'The IPSec integrity algorithm (IKE phase 1).',
                          type: 'string',
                          enum: [
                            'MD5',
                            'SHA1',
                            'SHA256',
                            'GCMAES128',
                            'GCMAES192',
                            'GCMAES256'
                          ],
                          'x-ms-enum': {
                            name: 'IpsecIntegrity',
                            modelAsString: true
                          }
                        },
                        ikeEncryption: {
                          description: 'The IKE encryption algorithm (IKE phase 2).',
                          type: 'string',
                          enum: [
                            'DES',
                            'DES3',
                            'AES128',
                            'AES192',
                            'AES256',
                            'GCMAES256',
                            'GCMAES128'
                          ],
                          'x-ms-enum': {
                            name: 'IkeEncryption',
                            modelAsString: true
                          }
                        },
                        ikeIntegrity: {
                          description: 'The IKE integrity algorithm (IKE phase 2).',
                          type: 'string',
                          enum: [
                            'MD5',
                            'SHA1',
                            'SHA256',
                            'SHA384',
                            'GCMAES256',
                            'GCMAES128'
                          ],
                          'x-ms-enum': { name: 'IkeIntegrity', modelAsString: true }
                        },
                        dhGroup: {
                          description: 'The DH Group used in IKE Phase 1 for initial SA.',
                          type: 'string',
                          enum: [
                            'None',
                            'DHGroup1',
                            'DHGroup2',
                            'DHGroup14',
                            'DHGroup2048',
                            'ECP256',
                            'ECP384',
                            'DHGroup24'
                          ],
                          'x-ms-enum': { name: 'DhGroup', modelAsString: true }
                        },
                        pfsGroup: {
                          description: 'The Pfs Group used in IKE Phase 2 for new child SA.',
                          type: 'string',
                          enum: [
                            'None',   'PFS1',
                            'PFS2',   'PFS2048',
                            'ECP256', 'ECP384',
                            'PFS24',  'PFS14',
                            'PFSMM'
                          ],
                          'x-ms-enum': { name: 'PfsGroup', modelAsString: true }
                        }
                      },
                      required: [
                        'saLifeTimeSeconds',
                        'saDataSizeKilobytes',
                        'ipsecEncryption',
                        'ipsecIntegrity',
                        'ikeEncryption',
                        'ikeIntegrity',
                        'dhGroup',
                        'pfsGroup'
                      ],
                      description: 'An IPSec Policy configuration for a virtual network gateway connection.'
                    },
                    description: 'The IPSec Policies to be considered by this connection.'
                  },
                  trafficSelectorPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        localAddressRanges: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A collection of local address spaces in CIDR format.'
                        },
                        remoteAddressRanges: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A collection of remote address spaces in CIDR format.'
                        }
                      },
                      required: [ 'localAddressRanges', 'remoteAddressRanges' ],
                      description: 'An traffic selector policy for a virtual network gateway connection.'
                    },
                    description: 'The Traffic Selector Policies to be considered by this connection.'
                  },
                  enableRateLimiting: { type: 'boolean', description: 'EnableBgp flag.' },
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Enable internet security.'
                  },
                  useLocalAzureIpAddress: {
                    type: 'boolean',
                    description: 'Use local azure ip to initiate connection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the VPN connection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  vpnLinkConnections: {
                    type: 'array',
                    description: 'List of all vpn site link connections to the gateway.',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the VPN site link connection.',
                          properties: {
                            vpnSiteLink: {
                              description: 'Id of the connected vpn site link.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            routingWeight: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Routing weight for vpn connection.'
                            },
                            vpnLinkConnectionMode: {
                              type: 'string',
                              description: 'Vpn link connection mode.',
                              enum: [
                                'Default',
                                'ResponderOnly',
                                'InitiatorOnly'
                              ],
                              'x-ms-enum': {
                                name: 'VpnLinkConnectionMode',
                                modelAsString: true
                              }
                            },
                            connectionStatus: {
                              description: 'The connection status.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Unknown',
                                'Connecting',
                                'Connected',
                                'NotConnected'
                              ],
                              'x-ms-enum': {
                                name: 'VpnConnectionStatus',
                                modelAsString: true
                              }
                            },
                            vpnConnectionProtocolType: {
                              description: 'Connection protocol used for this connection.',
                              type: 'string',
                              enum: [ 'IKEv2', 'IKEv1' ],
                              'x-ms-enum': {
                                name: 'VirtualNetworkGatewayConnectionProtocol',
                                modelAsString: true
                              }
                            },
                            ingressBytesTransferred: {
                              type: 'integer',
                              format: 'int64',
                              readOnly: true,
                              description: 'Ingress bytes transferred.'
                            },
                            egressBytesTransferred: {
                              type: 'integer',
                              format: 'int64',
                              readOnly: true,
                              description: 'Egress bytes transferred.'
                            },
                            connectionBandwidth: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Expected bandwidth in MBPS.'
                            },
                            sharedKey: {
                              type: 'string',
                              description: 'SharedKey for the vpn connection.'
                            },
                            enableBgp: {
                              type: 'boolean',
                              description: 'EnableBgp flag.'
                            },
                            vpnGatewayCustomBgpAddresses: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  ipConfigurationId: {
                                    type: 'string',
                                    description: 'The IpconfigurationId of ipconfiguration which belongs to gateway.'
                                  },
                                  customBgpIpAddress: {
                                    type: 'string',
                                    description: 'The custom BgpPeeringAddress which belongs to IpconfigurationId.'
                                  }
                                },
                                required: [
                                  'ipConfigurationId',
                                  'customBgpIpAddress'
                                ],
                                description: 'GatewayCustomBgpIpAddressIpConfiguration for a virtual network gateway connection.'
                              },
                              description: 'vpnGatewayCustomBgpAddresses used by this connection.',
                              'x-ms-identifiers': []
                            },
                            usePolicyBasedTrafficSelectors: {
                              type: 'boolean',
                              description: 'Enable policy-based traffic selectors.'
                            },
                            ipsecPolicies: {
                              type: 'array',
                              items: {
                                properties: {
                                  saLifeTimeSeconds: {
                                    type: 'integer',
                                    format: 'int32',
                                    description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.'
                                  },
                                  saDataSizeKilobytes: {
                                    type: 'integer',
                                    format: 'int32',
                                    description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.'
                                  },
                                  ipsecEncryption: {
                                    description: 'The IPSec encryption algorithm (IKE phase 1).',
                                    type: 'string',
                                    enum: [
                                      'None',      'DES',
                                      'DES3',      'AES128',
                                      'AES192',    'AES256',
                                      'GCMAES128', 'GCMAES192',
                                      'GCMAES256'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IpsecEncryption',
                                      modelAsString: true
                                    }
                                  },
                                  ipsecIntegrity: {
                                    description: 'The IPSec integrity algorithm (IKE phase 1).',
                                    type: 'string',
                                    enum: [
                                      'MD5',
                                      'SHA1',
                                      'SHA256',
                                      'GCMAES128',
                                      'GCMAES192',
                                      'GCMAES256'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IpsecIntegrity',
                                      modelAsString: true
                                    }
                                  },
                                  ikeEncryption: {
                                    description: 'The IKE encryption algorithm (IKE phase 2).',
                                    type: 'string',
                                    enum: [
                                      'DES',
                                      'DES3',
                                      'AES128',
                                      'AES192',
                                      'AES256',
                                      'GCMAES256',
                                      'GCMAES128'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IkeEncryption',
                                      modelAsString: true
                                    }
                                  },
                                  ikeIntegrity: {
                                    description: 'The IKE integrity algorithm (IKE phase 2).',
                                    type: 'string',
                                    enum: [
                                      'MD5',
                                      'SHA1',
                                      'SHA256',
                                      'SHA384',
                                      'GCMAES256',
                                      'GCMAES128'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IkeIntegrity',
                                      modelAsString: true
                                    }
                                  },
                                  dhGroup: {
                                    description: 'The DH Group used in IKE Phase 1 for initial SA.',
                                    type: 'string',
                                    enum: [
                                      'None',
                                      'DHGroup1',
                                      'DHGroup2',
                                      'DHGroup14',
                                      'DHGroup2048',
                                      'ECP256',
                                      'ECP384',
                                      'DHGroup24'
                                    ],
                                    'x-ms-enum': {
                                      name: 'DhGroup',
                                      modelAsString: true
                                    }
                                  },
                                  pfsGroup: {
                                    description: 'The Pfs Group used in IKE Phase 2 for new child SA.',
                                    type: 'string',
                                    enum: [
                                      'None',   'PFS1',
                                      'PFS2',   'PFS2048',
                                      'ECP256', 'ECP384',
                                      'PFS24',  'PFS14',
                                      'PFSMM'
                                    ],
                                    'x-ms-enum': {
                                      name: 'PfsGroup',
                                      modelAsString: true
                                    }
                                  }
                                },
                                required: [
                                  'saLifeTimeSeconds',
                                  'saDataSizeKilobytes',
                                  'ipsecEncryption',
                                  'ipsecIntegrity',
                                  'ikeEncryption',
                                  'ikeIntegrity',
                                  'dhGroup',
                                  'pfsGroup'
                                ],
                                description: 'An IPSec Policy configuration for a virtual network gateway connection.'
                              },
                              description: 'The IPSec Policies to be considered by this connection.'
                            },
                            enableRateLimiting: {
                              type: 'boolean',
                              description: 'EnableBgp flag.'
                            },
                            useLocalAzureIpAddress: {
                              type: 'boolean',
                              description: 'Use local azure ip to initiate connection.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the VPN site link connection resource.',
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
                            },
                            ingressNatRules: {
                              type: 'array',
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
                              description: 'List of ingress NatRules.'
                            },
                            egressNatRules: {
                              type: 'array',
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
                              description: 'List of egress NatRules.'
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
                      description: 'VpnSiteLinkConnection Resource.'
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
            description: 'VpnConnection Resource.'
          }
        },
        bgpSettings: {
          description: &quot;Local network gateway's BGP speaker settings.&quot;,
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
          description: 'The provisioning state of the VPN gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        vpnGatewayScaleUnit: {
          type: 'integer',
          format: 'int32',
          description: 'The scale unit for this vpn gateway.'
        },
        ipConfigurations: {
          type: 'array',
          readOnly: true,
          description: 'List of all IPs configured on the gateway.',
          items: {
            description: 'IP Configuration of a VPN Gateway Resource.',
            properties: {
              id: {
                type: 'string',
                description: 'The identifier of the IP configuration for a VPN Gateway.'
              },
              publicIpAddress: {
                type: 'string',
                description: 'The public IP address of this IP configuration.'
              },
              privateIpAddress: {
                type: 'string',
                description: 'The private IP address of this IP configuration.'
              }
            }
          }
        },
        enableBgpRouteTranslationForNat: {
          type: 'boolean',
          description: 'Enable BGP routes translation for NAT on this VpnGateway.'
        },
        isRoutingPreferenceInternet: {
          type: 'boolean',
          description: 'Enable Routing Preference property for the Public IP Interface of the VpnGateway.'
        },
        natRules: {
          type: 'array',
          description: 'List of all the nat Rules associated with the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VpnGateway NAT rule.',
                properties: {
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the NAT Rule resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  type: {
                    type: 'string',
                    description: 'The type of NAT rule for VPN NAT.',
                    enum: [ 'Static', 'Dynamic' ],
                    'x-ms-enum': { name: 'VpnNatRuleType', modelAsString: true }
                  },
                  mode: {
                    type: 'string',
                    description: 'The Source NAT direction of a VPN NAT.',
                    enum: [ 'EgressSnat', 'IngressSnat' ],
                    'x-ms-enum': { name: 'VpnNatRuleMode', modelAsString: true }
                  },
                  internalMappings: {
                    type: 'array',
                    items: {
                      properties: {
                        addressSpace: {
                          type: 'string',
                          description: 'Address space for Vpn NatRule mapping.'
                        },
                        portRange: {
                          type: 'string',
                          description: 'Port range for Vpn NatRule mapping.'
                        }
                      },
                      description: 'Vpn NatRule mapping.'
                    },
                    description: 'The private IP address internal mapping for NAT.'
                  },
                  externalMappings: {
                    type: 'array',
                    items: {
                      properties: {
                        addressSpace: {
                          type: 'string',
                          description: 'Address space for Vpn NatRule mapping.'
                        },
                        portRange: {
                          type: 'string',
                          description: 'Port range for Vpn NatRule mapping.'
                        }
                      },
                      description: 'Vpn NatRule mapping.'
                    },
                    description: 'The private IP address external mapping for NAT.'
                  },
                  ipConfigurationId: {
                    type: 'string',
                    description: 'The IP Configuration ID this NAT rule applies to.'
                  },
                  egressVpnSiteLinkConnections: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of egress VpnSiteLinkConnections.'
                  },
                  ingressVpnSiteLinkConnections: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of ingress VpnSiteLinkConnections.'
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
            description: 'VpnGatewayNatRule Resource.'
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
  description: 'VpnGateway Resource.'
}
" style="position: relative;">{
  required: [ 'location' ],
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the VPN gateway.',
      properties: {
        virtualHub: {
          description: 'The VirtualHub to which the gateway belongs.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        connections: {
          type: 'array',
          description: 'List of all vpn connections to the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VPN connection.',
                properties: {
                  remoteVpnSite: {
                    description: 'Id of the connected vpn site.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  routingWeight: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Routing weight for vpn connection.'
                  },
                  dpdTimeoutSeconds: {
                    type: 'integer',
                    format: 'int32',
                    description: 'DPD timeout in seconds for vpn connection.'
                  },
                  connectionStatus: {
                    description: 'The connection status.',
                    type: 'string',
                    readOnly: true,
                    enum: [
                      'Unknown',
                      'Connecting',
                      'Connected',
                      'NotConnected'
                    ],
                    'x-ms-enum': {
                      name: 'VpnConnectionStatus',
                      modelAsString: true
                    }
                  },
                  vpnConnectionProtocolType: {
                    description: 'Connection protocol used for this connection.',
                    type: 'string',
                    enum: [ 'IKEv2', 'IKEv1' ],
                    'x-ms-enum': {
                      name: 'VirtualNetworkGatewayConnectionProtocol',
                      modelAsString: true
                    }
                  },
                  ingressBytesTransferred: {
                    type: 'integer',
                    format: 'int64',
                    readOnly: true,
                    description: 'Ingress bytes transferred.'
                  },
                  egressBytesTransferred: {
                    type: 'integer',
                    format: 'int64',
                    readOnly: true,
                    description: 'Egress bytes transferred.'
                  },
                  connectionBandwidth: {
                    type: 'integer',
                    format: 'int32',
                    description: 'Expected bandwidth in MBPS.'
                  },
                  sharedKey: {
                    type: 'string',
                    description: 'SharedKey for the vpn connection.'
                  },
                  enableBgp: { type: 'boolean', description: 'EnableBgp flag.' },
                  usePolicyBasedTrafficSelectors: {
                    type: 'boolean',
                    description: 'Enable policy-based traffic selectors.'
                  },
                  ipsecPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        saLifeTimeSeconds: {
                          type: 'integer',
                          format: 'int32',
                          description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.'
                        },
                        saDataSizeKilobytes: {
                          type: 'integer',
                          format: 'int32',
                          description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.'
                        },
                        ipsecEncryption: {
                          description: 'The IPSec encryption algorithm (IKE phase 1).',
                          type: 'string',
                          enum: [
                            'None',      'DES',
                            'DES3',      'AES128',
                            'AES192',    'AES256',
                            'GCMAES128', 'GCMAES192',
                            'GCMAES256'
                          ],
                          'x-ms-enum': {
                            name: 'IpsecEncryption',
                            modelAsString: true
                          }
                        },
                        ipsecIntegrity: {
                          description: 'The IPSec integrity algorithm (IKE phase 1).',
                          type: 'string',
                          enum: [
                            'MD5',
                            'SHA1',
                            'SHA256',
                            'GCMAES128',
                            'GCMAES192',
                            'GCMAES256'
                          ],
                          'x-ms-enum': {
                            name: 'IpsecIntegrity',
                            modelAsString: true
                          }
                        },
                        ikeEncryption: {
                          description: 'The IKE encryption algorithm (IKE phase 2).',
                          type: 'string',
                          enum: [
                            'DES',
                            'DES3',
                            'AES128',
                            'AES192',
                            'AES256',
                            'GCMAES256',
                            'GCMAES128'
                          ],
                          'x-ms-enum': {
                            name: 'IkeEncryption',
                            modelAsString: true
                          }
                        },
                        ikeIntegrity: {
                          description: 'The IKE integrity algorithm (IKE phase 2).',
                          type: 'string',
                          enum: [
                            'MD5',
                            'SHA1',
                            'SHA256',
                            'SHA384',
                            'GCMAES256',
                            'GCMAES128'
                          ],
                          'x-ms-enum': { name: 'IkeIntegrity', modelAsString: true }
                        },
                        dhGroup: {
                          description: 'The DH Group used in IKE Phase 1 for initial SA.',
                          type: 'string',
                          enum: [
                            'None',
                            'DHGroup1',
                            'DHGroup2',
                            'DHGroup14',
                            'DHGroup2048',
                            'ECP256',
                            'ECP384',
                            'DHGroup24'
                          ],
                          'x-ms-enum': { name: 'DhGroup', modelAsString: true }
                        },
                        pfsGroup: {
                          description: 'The Pfs Group used in IKE Phase 2 for new child SA.',
                          type: 'string',
                          enum: [
                            'None',   'PFS1',
                            'PFS2',   'PFS2048',
                            'ECP256', 'ECP384',
                            'PFS24',  'PFS14',
                            'PFSMM'
                          ],
                          'x-ms-enum': { name: 'PfsGroup', modelAsString: true }
                        }
                      },
                      required: [
                        'saLifeTimeSeconds',
                        'saDataSizeKilobytes',
                        'ipsecEncryption',
                        'ipsecIntegrity',
                        'ikeEncryption',
                        'ikeIntegrity',
                        'dhGroup',
                        'pfsGroup'
                      ],
                      description: 'An IPSec Policy configuration for a virtual network gateway connection.'
                    },
                    description: 'The IPSec Policies to be considered by this connection.'
                  },
                  trafficSelectorPolicies: {
                    type: 'array',
                    items: {
                      properties: {
                        localAddressRanges: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A collection of local address spaces in CIDR format.'
                        },
                        remoteAddressRanges: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'A collection of remote address spaces in CIDR format.'
                        }
                      },
                      required: [ 'localAddressRanges', 'remoteAddressRanges' ],
                      description: 'An traffic selector policy for a virtual network gateway connection.'
                    },
                    description: 'The Traffic Selector Policies to be considered by this connection.'
                  },
                  enableRateLimiting: { type: 'boolean', description: 'EnableBgp flag.' },
                  enableInternetSecurity: {
                    type: 'boolean',
                    description: 'Enable internet security.'
                  },
                  useLocalAzureIpAddress: {
                    type: 'boolean',
                    description: 'Use local azure ip to initiate connection.'
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the VPN connection resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  vpnLinkConnections: {
                    type: 'array',
                    description: 'List of all vpn site link connections to the gateway.',
                    items: {
                      properties: {
                        properties: {
                          'x-ms-client-flatten': true,
                          description: 'Properties of the VPN site link connection.',
                          properties: {
                            vpnSiteLink: {
                              description: 'Id of the connected vpn site link.',
                              properties: {
                                id: {
                                  type: 'string',
                                  description: 'Resource ID.'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            routingWeight: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Routing weight for vpn connection.'
                            },
                            vpnLinkConnectionMode: {
                              type: 'string',
                              description: 'Vpn link connection mode.',
                              enum: [
                                'Default',
                                'ResponderOnly',
                                'InitiatorOnly'
                              ],
                              'x-ms-enum': {
                                name: 'VpnLinkConnectionMode',
                                modelAsString: true
                              }
                            },
                            connectionStatus: {
                              description: 'The connection status.',
                              type: 'string',
                              readOnly: true,
                              enum: [
                                'Unknown',
                                'Connecting',
                                'Connected',
                                'NotConnected'
                              ],
                              'x-ms-enum': {
                                name: 'VpnConnectionStatus',
                                modelAsString: true
                              }
                            },
                            vpnConnectionProtocolType: {
                              description: 'Connection protocol used for this connection.',
                              type: 'string',
                              enum: [ 'IKEv2', 'IKEv1' ],
                              'x-ms-enum': {
                                name: 'VirtualNetworkGatewayConnectionProtocol',
                                modelAsString: true
                              }
                            },
                            ingressBytesTransferred: {
                              type: 'integer',
                              format: 'int64',
                              readOnly: true,
                              description: 'Ingress bytes transferred.'
                            },
                            egressBytesTransferred: {
                              type: 'integer',
                              format: 'int64',
                              readOnly: true,
                              description: 'Egress bytes transferred.'
                            },
                            connectionBandwidth: {
                              type: 'integer',
                              format: 'int32',
                              description: 'Expected bandwidth in MBPS.'
                            },
                            sharedKey: {
                              type: 'string',
                              description: 'SharedKey for the vpn connection.'
                            },
                            enableBgp: {
                              type: 'boolean',
                              description: 'EnableBgp flag.'
                            },
                            vpnGatewayCustomBgpAddresses: {
                              type: 'array',
                              items: {
                                type: 'object',
                                properties: {
                                  ipConfigurationId: {
                                    type: 'string',
                                    description: 'The IpconfigurationId of ipconfiguration which belongs to gateway.'
                                  },
                                  customBgpIpAddress: {
                                    type: 'string',
                                    description: 'The custom BgpPeeringAddress which belongs to IpconfigurationId.'
                                  }
                                },
                                required: [
                                  'ipConfigurationId',
                                  'customBgpIpAddress'
                                ],
                                description: 'GatewayCustomBgpIpAddressIpConfiguration for a virtual network gateway connection.'
                              },
                              description: 'vpnGatewayCustomBgpAddresses used by this connection.',
                              'x-ms-identifiers': []
                            },
                            usePolicyBasedTrafficSelectors: {
                              type: 'boolean',
                              description: 'Enable policy-based traffic selectors.'
                            },
                            ipsecPolicies: {
                              type: 'array',
                              items: {
                                properties: {
                                  saLifeTimeSeconds: {
                                    type: 'integer',
                                    format: 'int32',
                                    description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.'
                                  },
                                  saDataSizeKilobytes: {
                                    type: 'integer',
                                    format: 'int32',
                                    description: 'The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.'
                                  },
                                  ipsecEncryption: {
                                    description: 'The IPSec encryption algorithm (IKE phase 1).',
                                    type: 'string',
                                    enum: [
                                      'None',      'DES',
                                      'DES3',      'AES128',
                                      'AES192',    'AES256',
                                      'GCMAES128', 'GCMAES192',
                                      'GCMAES256'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IpsecEncryption',
                                      modelAsString: true
                                    }
                                  },
                                  ipsecIntegrity: {
                                    description: 'The IPSec integrity algorithm (IKE phase 1).',
                                    type: 'string',
                                    enum: [
                                      'MD5',
                                      'SHA1',
                                      'SHA256',
                                      'GCMAES128',
                                      'GCMAES192',
                                      'GCMAES256'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IpsecIntegrity',
                                      modelAsString: true
                                    }
                                  },
                                  ikeEncryption: {
                                    description: 'The IKE encryption algorithm (IKE phase 2).',
                                    type: 'string',
                                    enum: [
                                      'DES',
                                      'DES3',
                                      'AES128',
                                      'AES192',
                                      'AES256',
                                      'GCMAES256',
                                      'GCMAES128'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IkeEncryption',
                                      modelAsString: true
                                    }
                                  },
                                  ikeIntegrity: {
                                    description: 'The IKE integrity algorithm (IKE phase 2).',
                                    type: 'string',
                                    enum: [
                                      'MD5',
                                      'SHA1',
                                      'SHA256',
                                      'SHA384',
                                      'GCMAES256',
                                      'GCMAES128'
                                    ],
                                    'x-ms-enum': {
                                      name: 'IkeIntegrity',
                                      modelAsString: true
                                    }
                                  },
                                  dhGroup: {
                                    description: 'The DH Group used in IKE Phase 1 for initial SA.',
                                    type: 'string',
                                    enum: [
                                      'None',
                                      'DHGroup1',
                                      'DHGroup2',
                                      'DHGroup14',
                                      'DHGroup2048',
                                      'ECP256',
                                      'ECP384',
                                      'DHGroup24'
                                    ],
                                    'x-ms-enum': {
                                      name: 'DhGroup',
                                      modelAsString: true
                                    }
                                  },
                                  pfsGroup: {
                                    description: 'The Pfs Group used in IKE Phase 2 for new child SA.',
                                    type: 'string',
                                    enum: [
                                      'None',   'PFS1',
                                      'PFS2',   'PFS2048',
                                      'ECP256', 'ECP384',
                                      'PFS24',  'PFS14',
                                      'PFSMM'
                                    ],
                                    'x-ms-enum': {
                                      name: 'PfsGroup',
                                      modelAsString: true
                                    }
                                  }
                                },
                                required: [
                                  'saLifeTimeSeconds',
                                  'saDataSizeKilobytes',
                                  'ipsecEncryption',
                                  'ipsecIntegrity',
                                  'ikeEncryption',
                                  'ikeIntegrity',
                                  'dhGroup',
                                  'pfsGroup'
                                ],
                                description: 'An IPSec Policy configuration for a virtual network gateway connection.'
                              },
                              description: 'The IPSec Policies to be considered by this connection.'
                            },
                            enableRateLimiting: {
                              type: 'boolean',
                              description: 'EnableBgp flag.'
                            },
                            useLocalAzureIpAddress: {
                              type: 'boolean',
                              description: 'Use local azure ip to initiate connection.'
                            },
                            provisioningState: {
                              readOnly: true,
                              description: 'The provisioning state of the VPN site link connection resource.',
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
                            },
                            ingressNatRules: {
                              type: 'array',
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
                              description: 'List of ingress NatRules.'
                            },
                            egressNatRules: {
                              type: 'array',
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
                              description: 'List of egress NatRules.'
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
                      description: 'VpnSiteLinkConnection Resource.'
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
            description: 'VpnConnection Resource.'
          }
        },
        bgpSettings: {
          description: "Local network gateway's BGP speaker settings.",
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
          description: 'The provisioning state of the VPN gateway resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        vpnGatewayScaleUnit: {
          type: 'integer',
          format: 'int32',
          description: 'The scale unit for this vpn gateway.'
        },
        ipConfigurations: {
          type: 'array',
          readOnly: true,
          description: 'List of all IPs configured on the gateway.',
          items: {
            description: 'IP Configuration of a VPN Gateway Resource.',
            properties: {
              id: {
                type: 'string',
                description: 'The identifier of the IP configuration for a VPN Gateway.'
              },
              publicIpAddress: {
                type: 'string',
                description: 'The public IP address of this IP configuration.'
              },
              privateIpAddress: {
                type: 'string',
                description: 'The private IP address of this IP configuration.'
              }
            }
          }
        },
        enableBgpRouteTranslationForNat: {
          type: 'boolean',
          description: 'Enable BGP routes translation for NAT on this VpnGateway.'
        },
        isRoutingPreferenceInternet: {
          type: 'boolean',
          description: 'Enable Routing Preference property for the Public IP Interface of the VpnGateway.'
        },
        natRules: {
          type: 'array',
          description: 'List of all the nat Rules associated with the gateway.',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the VpnGateway NAT rule.',
                properties: {
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the NAT Rule resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  type: {
                    type: 'string',
                    description: 'The type of NAT rule for VPN NAT.',
                    enum: [ 'Static', 'Dynamic' ],
                    'x-ms-enum': { name: 'VpnNatRuleType', modelAsString: true }
                  },
                  mode: {
                    type: 'string',
                    description: 'The Source NAT direction of a VPN NAT.',
                    enum: [ 'EgressSnat', 'IngressSnat' ],
                    'x-ms-enum': { name: 'VpnNatRuleMode', modelAsString: true }
                  },
                  internalMappings: {
                    type: 'array',
                    items: {
                      properties: {
                        addressSpace: {
                          type: 'string',
                          description: 'Address space for Vpn NatRule mapping.'
                        },
                        portRange: {
                          type: 'string',
                          description: 'Port range for Vpn NatRule mapping.'
                        }
                      },
                      description: 'Vpn NatRule mapping.'
                    },
                    description: 'The private IP address internal mapping for NAT.'
                  },
                  externalMappings: {
                    type: 'array',
                    items: {
                      properties: {
                        addressSpace: {
                          type: 'string',
                          description: 'Address space for Vpn NatRule mapping.'
                        },
                        portRange: {
                          type: 'string',
                          description: 'Port range for Vpn NatRule mapping.'
                        }
                      },
                      description: 'Vpn NatRule mapping.'
                    },
                    description: 'The private IP address external mapping for NAT.'
                  },
                  ipConfigurationId: {
                    type: 'string',
                    description: 'The IP Configuration ID this NAT rule applies to.'
                  },
                  egressVpnSiteLinkConnections: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of egress VpnSiteLinkConnections.'
                  },
                  ingressVpnSiteLinkConnections: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        id: { type: 'string', description: 'Resource ID.' }
                      },
                      description: 'Reference to another subresource.',
                      'x-ms-azure-resource': true
                    },
                    description: 'List of ingress VpnSiteLinkConnections.'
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
            description: 'VpnGatewayNatRule Resource.'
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
  description: 'VpnGateway Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualWan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

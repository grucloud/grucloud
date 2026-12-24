// docs/Providers/Azure/resources/Network/VirtualNetworkPeering.md
var frontmatter = {
	"id": "VirtualNetworkPeering",
	"title": "VirtualNetworkPeering"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create peering",
				"id": "create-peering",
				"level": 3,
				"children": []
			},
			{
				"value": "Sync Peering",
				"id": "sync-peering",
				"level": 3,
				"children": []
			},
			{
				"value": "Create peering with remote virtual network encryption",
				"id": "create-peering-with-remote-virtual-network-encryption",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="virtual-network-peering">VirtualNetworkPeering</h1>
<p>Provides a <strong>VirtualNetworkPeering</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-peering">Create peering</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetworkPeering&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetworkPeering&quot;,
    properties: () => ({
      properties: {
        allowVirtualNetworkAccess: true,
        allowForwardedTraffic: true,
        allowGatewayTransit: false,
        useRemoteGateways: false,
        remoteVirtualNetwork: {
          id: &quot;/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetwork: &quot;myVirtualNetwork&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetworkPeering"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkPeering"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">allowVirtualNetworkAccess</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowForwardedTraffic</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowGatewayTransit</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">useRemoteGateways</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">remoteVirtualNetwork</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetwork</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    }),
  },
];

</code></pre>
<h3 id="sync-peering">Sync Peering</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetworkPeering&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetworkPeering&quot;,
    properties: () => ({
      properties: {
        allowVirtualNetworkAccess: true,
        allowForwardedTraffic: true,
        allowGatewayTransit: false,
        useRemoteGateways: false,
        remoteVirtualNetwork: {
          id: &quot;/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetwork: &quot;myVirtualNetwork&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetworkPeering"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkPeering"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">allowVirtualNetworkAccess</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowForwardedTraffic</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowGatewayTransit</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">useRemoteGateways</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">remoteVirtualNetwork</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetwork</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-peering-with-remote-virtual-network-encryption">Create peering with remote virtual network encryption</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;VirtualNetworkPeering&quot;,
    group: &quot;Network&quot;,
    name: &quot;myVirtualNetworkPeering&quot;,
    properties: () => ({
      properties: {
        allowVirtualNetworkAccess: true,
        allowForwardedTraffic: true,
        allowGatewayTransit: false,
        useRemoteGateways: false,
        remoteVirtualNetwork: {
          id: &quot;/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetwork: &quot;myVirtualNetwork&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"VirtualNetworkPeering"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myVirtualNetworkPeering"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">allowVirtualNetworkAccess</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowForwardedTraffic</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">allowGatewayTransit</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">useRemoteGateways</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">remoteVirtualNetwork</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/peerTest/providers/Microsoft.Network/virtualNetworks/vnet2"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetwork</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualNetwork.md">VirtualNetwork</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual network peering.',
      properties: {
        allowVirtualNetworkAccess: {
          type: 'boolean',
          description: 'Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.'
        },
        allowForwardedTraffic: {
          type: 'boolean',
          description: 'Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.'
        },
        allowGatewayTransit: {
          type: 'boolean',
          description: 'If gateway links can be used in remote virtual networking to link to this virtual network.'
        },
        useRemoteGateways: {
          type: 'boolean',
          description: 'If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.'
        },
        remoteVirtualNetwork: {
          description: 'The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        remoteAddressSpace: {
          description: 'The reference to the address space peered with the remote virtual network.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        remoteVirtualNetworkAddressSpace: {
          description: 'The reference to the current address space of the remote virtual network.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        remoteBgpCommunities: {
          default: null,
          description: &quot;The reference to the remote virtual network's Bgp Communities.&quot;,
          properties: {
            virtualNetworkCommunity: {
              type: 'string',
              description: 'The BGP community associated with the virtual network.'
            },
            regionalCommunity: {
              type: 'string',
              readOnly: true,
              description: 'The BGP community associated with the region of the virtual network.'
            }
          },
          required: [ 'virtualNetworkCommunity' ]
        },
        remoteVirtualNetworkEncryption: {
          readOnly: true,
          default: null,
          description: &quot;The reference to the remote virtual network's encryption&quot;,
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates if encryption is enabled on the virtual network.'
            },
            enforcement: {
              type: 'string',
              description: 'If the encrypted VNet allows VM that does not support encryption',
              enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
              'x-ms-enum': {
                name: 'VirtualNetworkEncryptionEnforcement',
                modelAsString: true
              }
            }
          },
          required: [ 'enabled' ]
        },
        peeringState: {
          type: 'string',
          description: 'The status of the virtual network peering.',
          enum: [ 'Initiated', 'Connected', 'Disconnected' ],
          'x-ms-enum': { name: 'VirtualNetworkPeeringState', modelAsString: true }
        },
        peeringSyncLevel: {
          type: 'string',
          description: 'The peering sync status of the virtual network peering.',
          enum: [
            'FullyInSync',
            'RemoteNotInSync',
            'LocalNotInSync',
            'LocalAndRemoteNotInSync'
          ],
          'x-ms-enum': { name: 'VirtualNetworkPeeringLevel', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual network peering resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        doNotVerifyRemoteGateways: {
          type: 'boolean',
          description: 'If we need to verify the provisioning state of the remote gateway.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resourceGuid property of the Virtual Network peering resource.'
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
    type: { type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Peerings in a virtual network resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the virtual network peering.',
      properties: {
        allowVirtualNetworkAccess: {
          type: 'boolean',
          description: 'Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.'
        },
        allowForwardedTraffic: {
          type: 'boolean',
          description: 'Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.'
        },
        allowGatewayTransit: {
          type: 'boolean',
          description: 'If gateway links can be used in remote virtual networking to link to this virtual network.'
        },
        useRemoteGateways: {
          type: 'boolean',
          description: 'If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.'
        },
        remoteVirtualNetwork: {
          description: 'The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        remoteAddressSpace: {
          description: 'The reference to the address space peered with the remote virtual network.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        remoteVirtualNetworkAddressSpace: {
          description: 'The reference to the current address space of the remote virtual network.',
          properties: {
            addressPrefixes: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of address blocks reserved for this virtual network in CIDR notation.'
            }
          }
        },
        remoteBgpCommunities: {
          default: null,
          description: "The reference to the remote virtual network's Bgp Communities.",
          properties: {
            virtualNetworkCommunity: {
              type: 'string',
              description: 'The BGP community associated with the virtual network.'
            },
            regionalCommunity: {
              type: 'string',
              readOnly: true,
              description: 'The BGP community associated with the region of the virtual network.'
            }
          },
          required: [ 'virtualNetworkCommunity' ]
        },
        remoteVirtualNetworkEncryption: {
          readOnly: true,
          default: null,
          description: "The reference to the remote virtual network's encryption",
          type: 'object',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates if encryption is enabled on the virtual network.'
            },
            enforcement: {
              type: 'string',
              description: 'If the encrypted VNet allows VM that does not support encryption',
              enum: [ 'DropUnencrypted', 'AllowUnencrypted' ],
              'x-ms-enum': {
                name: 'VirtualNetworkEncryptionEnforcement',
                modelAsString: true
              }
            }
          },
          required: [ 'enabled' ]
        },
        peeringState: {
          type: 'string',
          description: 'The status of the virtual network peering.',
          enum: [ 'Initiated', 'Connected', 'Disconnected' ],
          'x-ms-enum': { name: 'VirtualNetworkPeeringState', modelAsString: true }
        },
        peeringSyncLevel: {
          type: 'string',
          description: 'The peering sync status of the virtual network peering.',
          enum: [
            'FullyInSync',
            'RemoteNotInSync',
            'LocalNotInSync',
            'LocalAndRemoteNotInSync'
          ],
          'x-ms-enum': { name: 'VirtualNetworkPeeringLevel', modelAsString: true }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the virtual network peering resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        doNotVerifyRemoteGateways: {
          type: 'boolean',
          description: 'If we need to verify the provisioning state of the remote gateway.'
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resourceGuid property of the Virtual Network peering resource.'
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
    type: { type: 'string', description: 'Resource type.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Peerings in a virtual network resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/virtualNetwork.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

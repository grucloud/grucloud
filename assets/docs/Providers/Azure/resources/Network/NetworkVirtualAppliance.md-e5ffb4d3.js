// docs/Providers/Azure/resources/Network/NetworkVirtualAppliance.md
var frontmatter = {
	"id": "NetworkVirtualAppliance",
	"title": "NetworkVirtualAppliance"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create NetworkVirtualAppliance",
			"id": "create-network-virtual-appliance",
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
var contentHtml = `<h1 id="network-virtual-appliance">NetworkVirtualAppliance</h1>
<p>Provides a <strong>NetworkVirtualAppliance</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-network-virtual-appliance">Create NetworkVirtualAppliance</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;NetworkVirtualAppliance&quot;,
    group: &quot;Network&quot;,
    name: &quot;myNetworkVirtualAppliance&quot;,
    properties: () => ({
      tags: { key1: &quot;value1&quot; },
      identity: {
        type: &quot;UserAssigned&quot;,
        userAssignedIdentities: {
          &quot;/subscriptions/subid/resourcegroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity1&quot;:
            {},
        },
      },
      location: &quot;West US&quot;,
      properties: {
        nvaSku: {
          vendor: &quot;Cisco SDWAN&quot;,
          bundledScaleUnit: &quot;1&quot;,
          marketPlaceVersion: &quot;12.1&quot;,
        },
        virtualHub: {
          id: &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/hub1&quot;,
        },
        bootStrapConfigurationBlobs: [
          &quot;https://csrncvhdstorage1.blob.core.windows.net/csrncvhdstoragecont/csrbootstrapconfig&quot;,
        ],
        cloudInitConfigurationBlobs: [
          &quot;https://csrncvhdstorage1.blob.core.windows.net/csrncvhdstoragecont/csrcloudinitconfig&quot;,
        ],
        virtualApplianceAsn: 10000,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      virtualHub: &quot;myVirtualHub&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"NetworkVirtualAppliance"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myNetworkVirtualAppliance"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"value1"</span> },
      <span class="hljs-attr">identity</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"UserAssigned"</span>,
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-string">"/subscriptions/subid/resourcegroups/rg1/providers/Microsoft.ManagedIdentity/userAssignedIdentities/identity1"</span>:
            {},
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">nvaSku</span>: {
          <span class="hljs-attr">vendor</span>: <span class="hljs-string">"Cisco SDWAN"</span>,
          <span class="hljs-attr">bundledScaleUnit</span>: <span class="hljs-string">"1"</span>,
          <span class="hljs-attr">marketPlaceVersion</span>: <span class="hljs-string">"12.1"</span>,
        },
        <span class="hljs-attr">virtualHub</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/virtualHubs/hub1"</span>,
        },
        <span class="hljs-attr">bootStrapConfigurationBlobs</span>: [
          <span class="hljs-string">"https://csrncvhdstorage1.blob.core.windows.net/csrncvhdstoragecont/csrbootstrapconfig"</span>,
        ],
        <span class="hljs-attr">cloudInitConfigurationBlobs</span>: [
          <span class="hljs-string">"https://csrncvhdstorage1.blob.core.windows.net/csrncvhdstoragecont/csrcloudinitconfig"</span>,
        ],
        <span class="hljs-attr">virtualApplianceAsn</span>: <span class="hljs-number">10000</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">virtualHub</span>: <span class="hljs-string">"myVirtualHub"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../Network/VirtualHub.md">VirtualHub</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Network Virtual Appliance.',
      properties: {
        nvaSku: {
          readOnly: false,
          description: 'Network Virtual Appliance SKU.',
          properties: {
            vendor: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Vendor.'
            },
            bundledScaleUnit: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Scale Unit.'
            },
            marketPlaceVersion: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Version.'
            }
          }
        },
        addressPrefix: {
          type: 'string',
          readOnly: true,
          description: 'Address Prefix.'
        },
        bootStrapConfigurationBlobs: {
          type: 'array',
          readOnly: false,
          description: 'BootStrapConfigurationBlobs storage URLs.',
          items: { type: 'string' }
        },
        virtualHub: {
          readOnly: false,
          description: 'The Virtual Hub where Network Virtual Appliance is being deployed.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        cloudInitConfigurationBlobs: {
          type: 'array',
          readOnly: false,
          description: 'CloudInitConfigurationBlob storage URLs.',
          items: { type: 'string' }
        },
        cloudInitConfiguration: {
          type: 'string',
          readOnly: false,
          description: 'CloudInitConfiguration string in plain text.'
        },
        virtualApplianceAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualAppliance ASN.'
        },
        sshPublicKey: {
          type: 'string',
          readOnly: false,
          description: 'Public key for SSH login.'
        },
        virtualApplianceNics: {
          type: 'array',
          readOnly: true,
          description: 'List of Virtual Appliance Network Interfaces.',
          items: {
            properties: {
              name: {
                type: 'string',
                readOnly: true,
                description: 'NIC name.'
              },
              publicIpAddress: {
                type: 'string',
                readOnly: true,
                description: 'Public IP address.'
              },
              privateIpAddress: {
                type: 'string',
                readOnly: true,
                description: 'Private IP address.'
              }
            },
            description: 'Network Virtual Appliance NIC properties.'
          }
        },
        virtualApplianceSites: {
          type: 'array',
          readOnly: true,
          description: 'List of references to VirtualApplianceSite.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        inboundSecurityRules: {
          type: 'array',
          readOnly: true,
          description: 'List of references to InboundSecurityRules.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          description: 'The provisioning state of the resource.',
          readOnly: true,
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    identity: {
      description: 'The service principal that has read access to cloud-init and config blob.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: &quot;The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.&quot;,
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          },
          description: &quot;The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;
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
  description: 'NetworkVirtualAppliance Resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the Network Virtual Appliance.',
      properties: {
        nvaSku: {
          readOnly: false,
          description: 'Network Virtual Appliance SKU.',
          properties: {
            vendor: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Vendor.'
            },
            bundledScaleUnit: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Scale Unit.'
            },
            marketPlaceVersion: {
              type: 'string',
              readOnly: false,
              description: 'Virtual Appliance Version.'
            }
          }
        },
        addressPrefix: {
          type: 'string',
          readOnly: true,
          description: 'Address Prefix.'
        },
        bootStrapConfigurationBlobs: {
          type: 'array',
          readOnly: false,
          description: 'BootStrapConfigurationBlobs storage URLs.',
          items: { type: 'string' }
        },
        virtualHub: {
          readOnly: false,
          description: 'The Virtual Hub where Network Virtual Appliance is being deployed.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        cloudInitConfigurationBlobs: {
          type: 'array',
          readOnly: false,
          description: 'CloudInitConfigurationBlob storage URLs.',
          items: { type: 'string' }
        },
        cloudInitConfiguration: {
          type: 'string',
          readOnly: false,
          description: 'CloudInitConfiguration string in plain text.'
        },
        virtualApplianceAsn: {
          type: 'integer',
          readOnly: false,
          format: 'int64',
          minimum: 0,
          maximum: 4294967295,
          description: 'VirtualAppliance ASN.'
        },
        sshPublicKey: {
          type: 'string',
          readOnly: false,
          description: 'Public key for SSH login.'
        },
        virtualApplianceNics: {
          type: 'array',
          readOnly: true,
          description: 'List of Virtual Appliance Network Interfaces.',
          items: {
            properties: {
              name: {
                type: 'string',
                readOnly: true,
                description: 'NIC name.'
              },
              publicIpAddress: {
                type: 'string',
                readOnly: true,
                description: 'Public IP address.'
              },
              privateIpAddress: {
                type: 'string',
                readOnly: true,
                description: 'Private IP address.'
              }
            },
            description: 'Network Virtual Appliance NIC properties.'
          }
        },
        virtualApplianceSites: {
          type: 'array',
          readOnly: true,
          description: 'List of references to VirtualApplianceSite.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        inboundSecurityRules: {
          type: 'array',
          readOnly: true,
          description: 'List of references to InboundSecurityRules.',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          }
        },
        provisioningState: {
          description: 'The provisioning state of the resource.',
          readOnly: true,
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    identity: {
      description: 'The service principal that has read access to cloud-init and config blob.',
      properties: {
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'
        },
        type: {
          type: 'string',
          description: "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
        },
        userAssignedIdentities: {
          type: 'object',
          additionalProperties: {
            type: 'object',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          },
          description: "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'."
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
  description: 'NetworkVirtualAppliance Resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkVirtualAppliance.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

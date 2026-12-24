// docs/Providers/Azure/resources/Web/AppServiceEnvironment.md
var frontmatter = {
	"id": "AppServiceEnvironment",
	"title": "AppServiceEnvironment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update an App Service Environment.",
			"id": "create-or-update-an-app-service-environment",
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
var contentHtml = `<h1 id="app-service-environment">AppServiceEnvironment</h1>
<p>Provides a <strong>AppServiceEnvironment</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-an-app-service-environment">Create or update an App Service Environment.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AppServiceEnvironment&quot;,
    group: &quot;Web&quot;,
    name: &quot;myAppServiceEnvironment&quot;,
    properties: () => ({
      kind: &quot;Asev3&quot;,
      location: &quot;South Central US&quot;,
      properties: {
        virtualNetwork: {
          id: &quot;/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/test-rg/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/delegated&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualNetwork: &quot;myVirtualNetwork&quot;,
      appServiceEnvironmentAseCustomDnsSuffixConfiguration:
        &quot;myAppServiceEnvironmentAseCustomDnsSuffixConfiguration&quot;,
      appServiceEnvironmentAseV3NetworkingConfiguration:
        &quot;myAppServiceEnvironmentAseV3NetworkingConfiguration&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AppServiceEnvironment"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServiceEnvironment"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">kind</span>: <span class="hljs-string">"Asev3"</span>,
      <span class="hljs-attr">location</span>: <span class="hljs-string">"South Central US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">virtualNetwork</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/test-rg/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/delegated"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualNetwork</span>: <span class="hljs-string">"myVirtualNetwork"</span>,
      <span class="hljs-attr">appServiceEnvironmentAseCustomDnsSuffixConfiguration</span>:
        <span class="hljs-string">"myAppServiceEnvironmentAseCustomDnsSuffixConfiguration"</span>,
      <span class="hljs-attr">appServiceEnvironmentAseV3NetworkingConfiguration</span>:
        <span class="hljs-string">"myAppServiceEnvironmentAseV3NetworkingConfiguration"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualNetwork.md">VirtualNetwork</a></li>
<li><a href="../Web/AppServiceEnvironmentAseCustomDnsSuffixConfiguration.md">AppServiceEnvironmentAseCustomDnsSuffixConfiguration</a></li>
<li><a href="../Web/AppServiceEnvironmentAseV3NetworkingConfiguration.md">AppServiceEnvironmentAseV3NetworkingConfiguration</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'App Service Environment ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure resource. This resource is tracked in Azure Resource Manager',
      required: [ 'location' ],
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        location: { description: 'Resource Location.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        },
        tags: {
          description: 'Resource tags.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      required: [ 'virtualNetwork' ],
      properties: {
        provisioningState: {
          description: 'Provisioning state of the App Service Environment.',
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'InProgress',
            'Deleting'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: false }
        },
        status: {
          description: 'Current status of the App Service Environment.',
          enum: [ 'Preparing', 'Ready', 'Scaling', 'Deleting' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'HostingEnvironmentStatus', modelAsString: false }
        },
        virtualNetwork: {
          description: 'Description of the Virtual Network.',
          required: [ 'id' ],
          type: 'object',
          properties: {
            id: {
              description: 'Resource id of the Virtual Network.',
              type: 'string'
            },
            name: {
              description: 'Name of the Virtual Network (read-only).',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the Virtual Network (read-only).',
              type: 'string',
              readOnly: true
            },
            subnet: {
              description: 'Subnet within the Virtual Network.',
              type: 'string'
            }
          }
        },
        internalLoadBalancingMode: {
          description: 'Specifies which endpoints to serve internally in the Virtual Network for the App Service Environment.',
          enum: [ 'None', 'Web', 'Publishing', 'Web, Publishing' ],
          type: 'string',
          'x-ms-enum': { name: 'LoadBalancingMode', modelAsString: true }
        },
        multiSize: {
          description: 'Front-end VM size, e.g. &quot;Medium&quot;, &quot;Large&quot;.',
          type: 'string'
        },
        multiRoleCount: {
          format: 'int32',
          description: 'Number of front-end instances.',
          type: 'integer',
          readOnly: true
        },
        ipsslAddressCount: {
          format: 'int32',
          description: 'Number of IP SSL addresses reserved for the App Service Environment.',
          type: 'integer'
        },
        dnsSuffix: {
          description: 'DNS suffix of the App Service Environment.',
          type: 'string'
        },
        maximumNumberOfMachines: {
          format: 'int32',
          description: 'Maximum number of VMs in the App Service Environment.',
          type: 'integer',
          readOnly: true
        },
        frontEndScaleFactor: {
          format: 'int32',
          description: 'Scale factor for front-ends.',
          type: 'integer'
        },
        suspended: {
          description: '<code>true</code> if the App Service Environment is suspended; otherwise, <code>false</code>. The environment can be suspended, e.g. when the management endpoint is no longer available\\n' +
            ' (most likely because NSG blocked the incoming traffic).',
          type: 'boolean',
          readOnly: true
        },
        clusterSettings: {
          description: 'Custom settings for changing the behavior of the App Service Environment.',
          type: 'array',
          items: {
            description: 'Name value pair.',
            type: 'object',
            properties: {
              name: { description: 'Pair name.', type: 'string' },
              value: { description: 'Pair value.', type: 'string' }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        userWhitelistedIpRanges: {
          description: 'User added ip ranges to whitelist on ASE db',
          type: 'array',
          items: { type: 'string' }
        },
        hasLinuxWorkers: {
          description: 'Flag that displays whether an ASE has linux workers or not',
          type: 'boolean',
          readOnly: true
        },
        upgradePreference: {
          description: 'Upgrade Preference',
          default: 'None',
          enum: [ 'None', 'Early', 'Late', 'Manual' ],
          type: 'string',
          'x-ms-enum': {
            name: 'UpgradePreference',
            modelAsString: true,
            values: [
              {
                value: 'None',
                description: 'No preference on when this App Service Environment will be upgraded'
              },
              {
                value: 'Early',
                description: &quot;This App Service Environment will be upgraded before others in the same region that have Upgrade Preference 'Late'&quot;
              },
              {
                value: 'Late',
                description: &quot;This App Service Environment will be upgraded after others in the same region that have Upgrade Preference 'Early'&quot;
              },
              {
                value: 'Manual',
                description: 'ASEv3 only. Once an upgrade is available, this App Service Environment will wait 10 days for the upgrade to be manually initiated. After 10 days the upgrade will begin automatically'
              }
            ]
          }
        },
        dedicatedHostCount: {
          format: 'int32',
          description: 'Dedicated Host Count',
          type: 'integer'
        },
        zoneRedundant: {
          description: 'Whether or not this App Service Environment is zone-redundant.',
          type: 'boolean'
        },
        customDnsSuffixConfiguration: {
          description: 'Full view of the custom domain suffix configuration for ASEv3.',
          type: 'object',
          allOf: [
            {
              description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
              type: 'object',
              properties: {
                id: {
                  description: 'Resource Id.',
                  type: 'string',
                  readOnly: true
                },
                name: {
                  description: 'Resource Name.',
                  type: 'string',
                  readOnly: true
                },
                kind: { description: 'Kind of resource.', type: 'string' },
                type: {
                  description: 'Resource type.',
                  type: 'string',
                  readOnly: true
                }
              },
              'x-ms-azure-resource': true
            }
          ],
          properties: {
            properties: {
              description: 'CustomDnsSuffixConfiguration resource specific properties',
              type: 'object',
              properties: {
                provisioningState: {
                  enum: [ 'Succeeded', 'Failed', 'Degraded', 'InProgress' ],
                  type: 'string',
                  readOnly: true,
                  'x-ms-enum': {
                    name: 'CustomDnsSuffixProvisioningState',
                    modelAsString: false
                  }
                },
                provisioningDetails: { type: 'string', readOnly: true },
                dnsSuffix: {
                  description: 'The default custom domain suffix to use for all sites deployed on the ASE.',
                  type: 'string'
                },
                certificateUrl: {
                  description: 'The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.',
                  type: 'string'
                },
                keyVaultReferenceIdentity: {
                  description: 'The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.',
                  type: 'string'
                }
              },
              'x-ms-client-flatten': true
            }
          }
        },
        networkingConfiguration: {
          description: 'Full view of networking configuration for an ASE.',
          type: 'object',
          allOf: [
            {
              description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
              type: 'object',
              properties: {
                id: {
                  description: 'Resource Id.',
                  type: 'string',
                  readOnly: true
                },
                name: {
                  description: 'Resource Name.',
                  type: 'string',
                  readOnly: true
                },
                kind: { description: 'Kind of resource.', type: 'string' },
                type: {
                  description: 'Resource type.',
                  type: 'string',
                  readOnly: true
                }
              },
              'x-ms-azure-resource': true
            }
          ],
          properties: {
            properties: {
              description: 'AseV3NetworkingConfiguration resource specific properties',
              type: 'object',
              properties: {
                windowsOutboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                linuxOutboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                externalInboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                internalInboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                allowNewPrivateEndpointConnections: {
                  description: 'Property to enable and disable new private endpoint connection creation on ASE',
                  type: 'boolean'
                },
                ftpEnabled: {
                  description: 'Property to enable and disable FTP on ASEV3',
                  type: 'boolean'
                },
                remoteDebugEnabled: {
                  description: 'Property to enable and disable Remote Debug on ASEV3',
                  type: 'boolean'
                },
                inboundIpAddressOverride: {
                  description: 'Customer provided Inbound IP Address. Only able to be set on Ase create.',
                  type: 'string'
                }
              },
              'x-ms-client-flatten': true
            }
          }
        },
        upgradeAvailability: {
          description: 'Whether an upgrade is available for this App Service Environment.',
          enum: [ 'None', 'Ready' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': {
            name: 'UpgradeAvailability',
            modelAsString: true,
            values: [
              {
                value: 'None',
                description: 'No upgrade is currently available for this App Service Environment'
              },
              {
                value: 'Ready',
                description: 'An upgrade is ready to be manually initiated on this App Service Environment'
              }
            ]
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'App Service Environment ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure resource. This resource is tracked in Azure Resource Manager',
      required: [ 'location' ],
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        location: { description: 'Resource Location.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        },
        tags: {
          description: 'Resource tags.',
          type: 'object',
          additionalProperties: { type: 'string' }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      required: [ 'virtualNetwork' ],
      properties: {
        provisioningState: {
          description: 'Provisioning state of the App Service Environment.',
          enum: [
            'Succeeded',
            'Failed',
            'Canceled',
            'InProgress',
            'Deleting'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: false }
        },
        status: {
          description: 'Current status of the App Service Environment.',
          enum: [ 'Preparing', 'Ready', 'Scaling', 'Deleting' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'HostingEnvironmentStatus', modelAsString: false }
        },
        virtualNetwork: {
          description: 'Description of the Virtual Network.',
          required: [ 'id' ],
          type: 'object',
          properties: {
            id: {
              description: 'Resource id of the Virtual Network.',
              type: 'string'
            },
            name: {
              description: 'Name of the Virtual Network (read-only).',
              type: 'string',
              readOnly: true
            },
            type: {
              description: 'Resource type of the Virtual Network (read-only).',
              type: 'string',
              readOnly: true
            },
            subnet: {
              description: 'Subnet within the Virtual Network.',
              type: 'string'
            }
          }
        },
        internalLoadBalancingMode: {
          description: 'Specifies which endpoints to serve internally in the Virtual Network for the App Service Environment.',
          enum: [ 'None', 'Web', 'Publishing', 'Web, Publishing' ],
          type: 'string',
          'x-ms-enum': { name: 'LoadBalancingMode', modelAsString: true }
        },
        multiSize: {
          description: 'Front-end VM size, e.g. "Medium", "Large".',
          type: 'string'
        },
        multiRoleCount: {
          format: 'int32',
          description: 'Number of front-end instances.',
          type: 'integer',
          readOnly: true
        },
        ipsslAddressCount: {
          format: 'int32',
          description: 'Number of IP SSL addresses reserved for the App Service Environment.',
          type: 'integer'
        },
        dnsSuffix: {
          description: 'DNS suffix of the App Service Environment.',
          type: 'string'
        },
        maximumNumberOfMachines: {
          format: 'int32',
          description: 'Maximum number of VMs in the App Service Environment.',
          type: 'integer',
          readOnly: true
        },
        frontEndScaleFactor: {
          format: 'int32',
          description: 'Scale factor for front-ends.',
          type: 'integer'
        },
        suspended: {
          description: '&lt;code&gt;true&lt;/code&gt; if the App Service Environment is suspended; otherwise, &lt;code&gt;false&lt;/code&gt;. The environment can be suspended, e.g. when the management endpoint is no longer available\\n' +
            ' (most likely because NSG blocked the incoming traffic).',
          type: 'boolean',
          readOnly: true
        },
        clusterSettings: {
          description: 'Custom settings for changing the behavior of the App Service Environment.',
          type: 'array',
          items: {
            description: 'Name value pair.',
            type: 'object',
            properties: {
              name: { description: 'Pair name.', type: 'string' },
              value: { description: 'Pair value.', type: 'string' }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        userWhitelistedIpRanges: {
          description: 'User added ip ranges to whitelist on ASE db',
          type: 'array',
          items: { type: 'string' }
        },
        hasLinuxWorkers: {
          description: 'Flag that displays whether an ASE has linux workers or not',
          type: 'boolean',
          readOnly: true
        },
        upgradePreference: {
          description: 'Upgrade Preference',
          default: 'None',
          enum: [ 'None', 'Early', 'Late', 'Manual' ],
          type: 'string',
          'x-ms-enum': {
            name: 'UpgradePreference',
            modelAsString: true,
            values: [
              {
                value: 'None',
                description: 'No preference on when this App Service Environment will be upgraded'
              },
              {
                value: 'Early',
                description: "This App Service Environment will be upgraded before others in the same region that have Upgrade Preference 'Late'"
              },
              {
                value: 'Late',
                description: "This App Service Environment will be upgraded after others in the same region that have Upgrade Preference 'Early'"
              },
              {
                value: 'Manual',
                description: 'ASEv3 only. Once an upgrade is available, this App Service Environment will wait 10 days for the upgrade to be manually initiated. After 10 days the upgrade will begin automatically'
              }
            ]
          }
        },
        dedicatedHostCount: {
          format: 'int32',
          description: 'Dedicated Host Count',
          type: 'integer'
        },
        zoneRedundant: {
          description: 'Whether or not this App Service Environment is zone-redundant.',
          type: 'boolean'
        },
        customDnsSuffixConfiguration: {
          description: 'Full view of the custom domain suffix configuration for ASEv3.',
          type: 'object',
          allOf: [
            {
              description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
              type: 'object',
              properties: {
                id: {
                  description: 'Resource Id.',
                  type: 'string',
                  readOnly: true
                },
                name: {
                  description: 'Resource Name.',
                  type: 'string',
                  readOnly: true
                },
                kind: { description: 'Kind of resource.', type: 'string' },
                type: {
                  description: 'Resource type.',
                  type: 'string',
                  readOnly: true
                }
              },
              'x-ms-azure-resource': true
            }
          ],
          properties: {
            properties: {
              description: 'CustomDnsSuffixConfiguration resource specific properties',
              type: 'object',
              properties: {
                provisioningState: {
                  enum: [ 'Succeeded', 'Failed', 'Degraded', 'InProgress' ],
                  type: 'string',
                  readOnly: true,
                  'x-ms-enum': {
                    name: 'CustomDnsSuffixProvisioningState',
                    modelAsString: false
                  }
                },
                provisioningDetails: { type: 'string', readOnly: true },
                dnsSuffix: {
                  description: 'The default custom domain suffix to use for all sites deployed on the ASE.',
                  type: 'string'
                },
                certificateUrl: {
                  description: 'The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.',
                  type: 'string'
                },
                keyVaultReferenceIdentity: {
                  description: 'The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.',
                  type: 'string'
                }
              },
              'x-ms-client-flatten': true
            }
          }
        },
        networkingConfiguration: {
          description: 'Full view of networking configuration for an ASE.',
          type: 'object',
          allOf: [
            {
              description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
              type: 'object',
              properties: {
                id: {
                  description: 'Resource Id.',
                  type: 'string',
                  readOnly: true
                },
                name: {
                  description: 'Resource Name.',
                  type: 'string',
                  readOnly: true
                },
                kind: { description: 'Kind of resource.', type: 'string' },
                type: {
                  description: 'Resource type.',
                  type: 'string',
                  readOnly: true
                }
              },
              'x-ms-azure-resource': true
            }
          ],
          properties: {
            properties: {
              description: 'AseV3NetworkingConfiguration resource specific properties',
              type: 'object',
              properties: {
                windowsOutboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                linuxOutboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                externalInboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                internalInboundIpAddresses: {
                  type: 'array',
                  items: { type: 'string' },
                  readOnly: true
                },
                allowNewPrivateEndpointConnections: {
                  description: 'Property to enable and disable new private endpoint connection creation on ASE',
                  type: 'boolean'
                },
                ftpEnabled: {
                  description: 'Property to enable and disable FTP on ASEV3',
                  type: 'boolean'
                },
                remoteDebugEnabled: {
                  description: 'Property to enable and disable Remote Debug on ASEV3',
                  type: 'boolean'
                },
                inboundIpAddressOverride: {
                  description: 'Customer provided Inbound IP Address. Only able to be set on Ase create.',
                  type: 'string'
                }
              },
              'x-ms-client-flatten': true
            }
          }
        },
        upgradeAvailability: {
          description: 'Whether an upgrade is available for this App Service Environment.',
          enum: [ 'None', 'Ready' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': {
            name: 'UpgradeAvailability',
            modelAsString: true,
            values: [
              {
                value: 'None',
                description: 'No upgrade is currently available for this App Service Environment'
              },
              {
                value: 'Ready',
                description: 'An upgrade is ready to be manually initiated on this App Service Environment'
              }
            ]
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/AppServiceEnvironments.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

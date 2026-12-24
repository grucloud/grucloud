// docs/Providers/Azure/resources/Network/BastionHost.md
var frontmatter = {
	"id": "BastionHost",
	"title": "BastionHost"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create Bastion Host",
			"id": "create-bastion-host",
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
var contentHtml = `<h1 id="bastion-host">BastionHost</h1>
<p>Provides a <strong>BastionHost</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-bastion-host">Create Bastion Host</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BastionHost&quot;,
    group: &quot;Network&quot;,
    name: &quot;myBastionHost&quot;,
    properties: () => ({ name: &quot;Standard&quot; }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      virtualHubIpConfigurations: [&quot;myVirtualHubIpConfiguration&quot;],
      subnets: [&quot;mySubnet&quot;],
      publicIpAddresses: [&quot;myPublicIPAddress&quot;],
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BastionHost"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBastionHost"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard"</span> }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">virtualHubIpConfigurations</span>: [<span class="hljs-string">"myVirtualHubIpConfiguration"</span>],
      <span class="hljs-attr">subnets</span>: [<span class="hljs-string">"mySubnet"</span>],
      <span class="hljs-attr">publicIpAddresses</span>: [<span class="hljs-string">"myPublicIPAddress"</span>],
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/VirtualHubIpConfiguration.md">VirtualHubIpConfiguration</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../Network/PublicIPAddress.md">PublicIPAddress</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Represents the bastion host resource.',
      properties: {
        ipConfigurations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Represents the ip configuration associated with the resource.',
                properties: {
                  subnet: {
                    description: 'Reference of the subnet resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  publicIPAddress: {
                    description: 'Reference of the PublicIP resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the bastion host IP configuration resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  privateIPAllocationMethod: {
                    description: 'Private IP allocation method.',
                    type: 'string',
                    enum: [ 'Static', 'Dynamic' ],
                    'x-ms-enum': { name: 'IPAllocationMethod', modelAsString: true }
                  }
                },
                required: [ 'subnet', 'publicIPAddress' ]
              },
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Ip configuration type.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'IP configuration of an Bastion Host.'
          },
          description: 'IP configuration of the Bastion Host resource.'
        },
        dnsName: {
          type: 'string',
          description: 'FQDN for the endpoint on which bastion host is accessible.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the bastion host resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        scaleUnits: {
          type: 'integer',
          format: 'int32',
          description: 'The scale units for the Bastion Host resource.',
          minimum: 2,
          maximum: 50
        },
        disableCopyPaste: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Copy/Paste feature of the Bastion Host resource.'
        },
        enableFileCopy: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable File Copy feature of the Bastion Host resource.'
        },
        enableIpConnect: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable IP Connect feature of the Bastion Host resource.'
        },
        enableShareableLink: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Shareable Link of the Bastion Host resource.'
        },
        enableTunneling: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Tunneling feature of the Bastion Host resource.'
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    sku: {
      description: 'The sku of this Bastion Host.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of this Bastion Host.',
          enum: [ 'Basic', 'Standard' ],
          default: 'Standard',
          'x-ms-enum': { name: 'BastionHostSkuName', modelAsString: true }
        }
      },
      type: 'object'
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
  description: 'Bastion Host resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Represents the bastion host resource.',
      properties: {
        ipConfigurations: {
          type: 'array',
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Represents the ip configuration associated with the resource.',
                properties: {
                  subnet: {
                    description: 'Reference of the subnet resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  publicIPAddress: {
                    description: 'Reference of the PublicIP resource.',
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    'x-ms-azure-resource': true
                  },
                  provisioningState: {
                    readOnly: true,
                    description: 'The provisioning state of the bastion host IP configuration resource.',
                    type: 'string',
                    enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                    'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                  },
                  privateIPAllocationMethod: {
                    description: 'Private IP allocation method.',
                    type: 'string',
                    enum: [ 'Static', 'Dynamic' ],
                    'x-ms-enum': { name: 'IPAllocationMethod', modelAsString: true }
                  }
                },
                required: [ 'subnet', 'publicIPAddress' ]
              },
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              etag: {
                type: 'string',
                readOnly: true,
                description: 'A unique read-only string that changes whenever the resource is updated.'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'Ip configuration type.'
              }
            },
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource ID.' } },
                description: 'Reference to another subresource.',
                'x-ms-azure-resource': true
              }
            ],
            description: 'IP configuration of an Bastion Host.'
          },
          description: 'IP configuration of the Bastion Host resource.'
        },
        dnsName: {
          type: 'string',
          description: 'FQDN for the endpoint on which bastion host is accessible.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the bastion host resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        scaleUnits: {
          type: 'integer',
          format: 'int32',
          description: 'The scale units for the Bastion Host resource.',
          minimum: 2,
          maximum: 50
        },
        disableCopyPaste: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Copy/Paste feature of the Bastion Host resource.'
        },
        enableFileCopy: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable File Copy feature of the Bastion Host resource.'
        },
        enableIpConnect: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable IP Connect feature of the Bastion Host resource.'
        },
        enableShareableLink: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Shareable Link of the Bastion Host resource.'
        },
        enableTunneling: {
          type: 'boolean',
          default: false,
          description: 'Enable/Disable Tunneling feature of the Bastion Host resource.'
        }
      }
    },
    etag: {
      type: 'string',
      readOnly: true,
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    sku: {
      description: 'The sku of this Bastion Host.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of this Bastion Host.',
          enum: [ 'Basic', 'Standard' ],
          default: 'Standard',
          'x-ms-enum': { name: 'BastionHostSkuName', modelAsString: true }
        }
      },
      type: 'object'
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
  description: 'Bastion Host resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/bastionHost.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

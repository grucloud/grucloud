// docs/Providers/Azure/resources/Network/PublicIPPrefix.md
var frontmatter = {
	"id": "PublicIPPrefix",
	"title": "PublicIPPrefix"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create public IP prefix defaults",
			"id": "create-public-ip-prefix-defaults",
			"level": 3,
			"children": []
		}, {
			"value": "Create public IP prefix allocation method",
			"id": "create-public-ip-prefix-allocation-method",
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
var contentHtml = `<h1 id="public-ip-prefix">PublicIPPrefix</h1>
<p>Provides a <strong>PublicIPPrefix</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-public-ip-prefix-defaults">Create public IP prefix defaults</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PublicIPPrefix&quot;,
    group: &quot;Network&quot;,
    name: &quot;myPublicIPPrefix&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: { prefixLength: 30 },
      sku: { name: &quot;Standard&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      customIpPrefix: &quot;myCustomIPPrefix&quot;,
      natGateway: &quot;myNatGateway&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PublicIPPrefix"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPublicIPPrefix"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">prefixLength</span>: <span class="hljs-number">30</span> },
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">customIpPrefix</span>: <span class="hljs-string">"myCustomIPPrefix"</span>,
      <span class="hljs-attr">natGateway</span>: <span class="hljs-string">"myNatGateway"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-public-ip-prefix-allocation-method">Create public IP prefix allocation method</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PublicIPPrefix&quot;,
    group: &quot;Network&quot;,
    name: &quot;myPublicIPPrefix&quot;,
    properties: () => [&quot;1&quot;],
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      customIpPrefix: &quot;myCustomIPPrefix&quot;,
      natGateway: &quot;myNatGateway&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PublicIPPrefix"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPublicIPPrefix"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> [<span class="hljs-string">"1"</span>],
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">customIpPrefix</span>: <span class="hljs-string">"myCustomIPPrefix"</span>,
      <span class="hljs-attr">natGateway</span>: <span class="hljs-string">"myNatGateway"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/CustomIPPrefix.md">CustomIPPrefix</a></li>
<li><a href="../Network/NatGateway.md">NatGateway</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    extendedLocation: {
      description: 'The extended location of the public ip address.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    sku: {
      description: 'The public IP prefix SKU.',
      properties: {
        name: {
          type: 'string',
          description: 'Name of a public IP prefix SKU.',
          enum: [ 'Standard' ],
          'x-ms-enum': { name: 'PublicIPPrefixSkuName', modelAsString: true }
        },
        tier: {
          type: 'string',
          description: 'Tier of a public IP prefix SKU.',
          enum: [ 'Regional', 'Global' ],
          'x-ms-enum': { name: 'PublicIPPrefixSkuTier', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Public IP prefix properties.',
      properties: {
        publicIPAddressVersion: {
          description: 'The public IP address version.',
          type: 'string',
          enum: [ 'IPv4', 'IPv6' ],
          'x-ms-enum': { name: 'IPVersion', modelAsString: true }
        },
        ipTags: {
          type: 'array',
          items: {
            properties: {
              ipTagType: {
                type: 'string',
                description: 'The IP tag type. Example: FirstPartyUsage.'
              },
              tag: {
                type: 'string',
                description: 'The value of the IP tag associated with the public IP. Example: SQL.'
              }
            },
            description: 'Contains the IpTag associated with the object.'
          },
          description: 'The list of tags associated with the public IP prefix.'
        },
        prefixLength: {
          type: 'integer',
          format: 'int32',
          description: 'The Length of the Public IP Prefix.'
        },
        ipPrefix: {
          readOnly: true,
          type: 'string',
          description: 'The allocated Prefix.'
        },
        publicIPAddresses: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'The PublicIPAddress Reference.'
              }
            },
            description: 'Reference to a public IP address.'
          },
          description: 'The list of all referenced PublicIPAddresses.'
        },
        loadBalancerFrontendIpConfiguration: {
          readOnly: true,
          description: 'The reference to load balancer frontend IP configuration associated with the public IP prefix.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        customIPPrefix: {
          description: 'The customIpPrefix that this prefix is associated with.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the public IP prefix resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the public IP prefix resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        natGateway: {
          description: 'NatGateway of Public IP Prefix.',
          properties: {
            sku: {
              description: 'The nat gateway SKU.',
              properties: {
                name: {
                  type: 'string',
                  description: 'Name of Nat Gateway SKU.',
                  enum: [ 'Standard' ],
                  'x-ms-enum': { name: 'NatGatewaySkuName', modelAsString: true }
                }
              }
            },
            properties: {
              'x-ms-client-flatten': true,
              description: 'Nat Gateway properties.',
              properties: {
                idleTimeoutInMinutes: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The idle timeout of the nat gateway.'
                },
                publicIpAddresses: {
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of public ip addresses associated with the nat gateway resource.'
                },
                publicIpPrefixes: {
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of public ip prefixes associated with the nat gateway resource.'
                },
                subnets: {
                  readOnly: true,
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of references to the subnets using this nat gateway resource.'
                },
                resourceGuid: {
                  readOnly: true,
                  type: 'string',
                  description: 'The resource GUID property of the NAT gateway resource.'
                },
                provisioningState: {
                  readOnly: true,
                  description: 'The provisioning state of the NAT gateway resource.',
                  type: 'string',
                  enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                  'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                }
              }
            },
            zones: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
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
          ]
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the IP allocated for the resource needs to come from.'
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
  description: 'Public IP prefix resource.'
}
" style="position: relative;">{
  properties: {
    extendedLocation: {
      description: 'The extended location of the public ip address.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    sku: {
      description: 'The public IP prefix SKU.',
      properties: {
        name: {
          type: 'string',
          description: 'Name of a public IP prefix SKU.',
          enum: [ 'Standard' ],
          'x-ms-enum': { name: 'PublicIPPrefixSkuName', modelAsString: true }
        },
        tier: {
          type: 'string',
          description: 'Tier of a public IP prefix SKU.',
          enum: [ 'Regional', 'Global' ],
          'x-ms-enum': { name: 'PublicIPPrefixSkuTier', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Public IP prefix properties.',
      properties: {
        publicIPAddressVersion: {
          description: 'The public IP address version.',
          type: 'string',
          enum: [ 'IPv4', 'IPv6' ],
          'x-ms-enum': { name: 'IPVersion', modelAsString: true }
        },
        ipTags: {
          type: 'array',
          items: {
            properties: {
              ipTagType: {
                type: 'string',
                description: 'The IP tag type. Example: FirstPartyUsage.'
              },
              tag: {
                type: 'string',
                description: 'The value of the IP tag associated with the public IP. Example: SQL.'
              }
            },
            description: 'Contains the IpTag associated with the object.'
          },
          description: 'The list of tags associated with the public IP prefix.'
        },
        prefixLength: {
          type: 'integer',
          format: 'int32',
          description: 'The Length of the Public IP Prefix.'
        },
        ipPrefix: {
          readOnly: true,
          type: 'string',
          description: 'The allocated Prefix.'
        },
        publicIPAddresses: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'The PublicIPAddress Reference.'
              }
            },
            description: 'Reference to a public IP address.'
          },
          description: 'The list of all referenced PublicIPAddresses.'
        },
        loadBalancerFrontendIpConfiguration: {
          readOnly: true,
          description: 'The reference to load balancer frontend IP configuration associated with the public IP prefix.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        customIPPrefix: {
          description: 'The customIpPrefix that this prefix is associated with.',
          properties: { id: { type: 'string', description: 'Resource ID.' } },
          'x-ms-azure-resource': true
        },
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the public IP prefix resource.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the public IP prefix resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        natGateway: {
          description: 'NatGateway of Public IP Prefix.',
          properties: {
            sku: {
              description: 'The nat gateway SKU.',
              properties: {
                name: {
                  type: 'string',
                  description: 'Name of Nat Gateway SKU.',
                  enum: [ 'Standard' ],
                  'x-ms-enum': { name: 'NatGatewaySkuName', modelAsString: true }
                }
              }
            },
            properties: {
              'x-ms-client-flatten': true,
              description: 'Nat Gateway properties.',
              properties: {
                idleTimeoutInMinutes: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The idle timeout of the nat gateway.'
                },
                publicIpAddresses: {
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of public ip addresses associated with the nat gateway resource.'
                },
                publicIpPrefixes: {
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of public ip prefixes associated with the nat gateway resource.'
                },
                subnets: {
                  readOnly: true,
                  type: 'array',
                  items: {
                    properties: {
                      id: { type: 'string', description: 'Resource ID.' }
                    },
                    description: 'Reference to another subresource.',
                    'x-ms-azure-resource': true
                  },
                  description: 'An array of references to the subnets using this nat gateway resource.'
                },
                resourceGuid: {
                  readOnly: true,
                  type: 'string',
                  description: 'The resource GUID property of the NAT gateway resource.'
                },
                provisioningState: {
                  readOnly: true,
                  description: 'The provisioning state of the NAT gateway resource.',
                  type: 'string',
                  enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
                  'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
                }
              }
            },
            zones: {
              type: 'array',
              items: { type: 'string' },
              description: 'A list of availability zones denoting the zone in which Nat Gateway should be deployed.'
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
          ]
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'A list of availability zones denoting the IP allocated for the resource needs to come from.'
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
  description: 'Public IP prefix resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/publicIpPrefix.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

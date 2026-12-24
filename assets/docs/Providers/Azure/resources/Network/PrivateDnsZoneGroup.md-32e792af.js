// docs/Providers/Azure/resources/Network/PrivateDnsZoneGroup.md
var frontmatter = {
	"id": "PrivateDnsZoneGroup",
	"title": "PrivateDnsZoneGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create private dns zone group",
			"id": "create-private-dns-zone-group",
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
var contentHtml = `<h1 id="private-dns-zone-group">PrivateDnsZoneGroup</h1>
<p>Provides a <strong>PrivateDnsZoneGroup</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-private-dns-zone-group">Create private dns zone group</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PrivateDnsZoneGroup&quot;,
    group: &quot;Network&quot;,
    name: &quot;myPrivateDnsZoneGroup&quot;,
    properties: () => ({
      properties: {
        privateDnsZoneConfigs: [
          {
            properties: {
              privateDnsZoneId:
                &quot;/subscriptions/subId/resourceGroups/rg1/providers/Microsoft.Network/privateDnsZones/zone1.com&quot;,
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      privateEndpoint: &quot;myPrivateEndpoint&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PrivateDnsZoneGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPrivateDnsZoneGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateDnsZoneConfigs</span>: [
          {
            <span class="hljs-attr">properties</span>: {
              <span class="hljs-attr">privateDnsZoneId</span>:
                <span class="hljs-string">"/subscriptions/subId/resourceGroups/rg1/providers/Microsoft.Network/privateDnsZones/zone1.com"</span>,
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">privateEndpoint</span>: <span class="hljs-string">"myPrivateEndpoint"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PrivateEndpoint.md">PrivateEndpoint</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    name: {
      type: 'string',
      description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the private dns zone group.',
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the private dns zone group resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        privateDnsZoneConfigs: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the private dns zone configuration.',
                properties: {
                  privateDnsZoneId: {
                    type: 'string',
                    description: 'The resource id of the private dns zone.'
                  },
                  recordSets: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        recordType: {
                          type: 'string',
                          description: 'Resource record type.'
                        },
                        recordSetName: {
                          type: 'string',
                          description: 'Recordset name.'
                        },
                        fqdn: {
                          type: 'string',
                          description: 'Fqdn that resolves to private endpoint ip address.'
                        },
                        provisioningState: {
                          readOnly: true,
                          description: 'The provisioning state of the recordset.',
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
                        ttl: {
                          type: 'integer',
                          description: 'Recordset time to live.'
                        },
                        ipAddresses: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'The private ip address of the private endpoint.'
                        }
                      },
                      description: 'A collective group of information about the record set information.'
                    },
                    description: 'A collection of information regarding a recordSet, holding information to identify private resources.'
                  }
                }
              }
            },
            description: 'PrivateDnsZoneConfig resource.'
          },
          description: 'A collection of private dns zone configurations of the private dns zone group.'
        }
      }
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Private dns zone group resource.'
}
" style="position: relative;">{
  properties: {
    name: {
      type: 'string',
      description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the private dns zone group.',
      properties: {
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the private dns zone group resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        privateDnsZoneConfigs: {
          type: 'array',
          items: {
            properties: {
              name: {
                type: 'string',
                description: 'Name of the resource that is unique within a resource group. This name can be used to access the resource.'
              },
              properties: {
                'x-ms-client-flatten': true,
                description: 'Properties of the private dns zone configuration.',
                properties: {
                  privateDnsZoneId: {
                    type: 'string',
                    description: 'The resource id of the private dns zone.'
                  },
                  recordSets: {
                    type: 'array',
                    readOnly: true,
                    items: {
                      properties: {
                        recordType: {
                          type: 'string',
                          description: 'Resource record type.'
                        },
                        recordSetName: {
                          type: 'string',
                          description: 'Recordset name.'
                        },
                        fqdn: {
                          type: 'string',
                          description: 'Fqdn that resolves to private endpoint ip address.'
                        },
                        provisioningState: {
                          readOnly: true,
                          description: 'The provisioning state of the recordset.',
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
                        ttl: {
                          type: 'integer',
                          description: 'Recordset time to live.'
                        },
                        ipAddresses: {
                          type: 'array',
                          items: { type: 'string' },
                          description: 'The private ip address of the private endpoint.'
                        }
                      },
                      description: 'A collective group of information about the record set information.'
                    },
                    description: 'A collection of information regarding a recordSet, holding information to identify private resources.'
                  }
                }
              }
            },
            description: 'PrivateDnsZoneConfig resource.'
          },
          description: 'A collection of private dns zone configurations of the private dns zone group.'
        }
      }
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Private dns zone group resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/privateEndpoint.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

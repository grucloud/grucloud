// docs/Providers/Azure/resources/Compute/DiskAccess.md
var frontmatter = {
	"id": "DiskAccess",
	"title": "DiskAccess"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a disk access resource.",
			"id": "create-a-disk-access-resource",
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
var contentHtml = `<h1 id="disk-access">DiskAccess</h1>
<p>Provides a <strong>DiskAccess</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-disk-access-resource">Create a disk access resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DiskAccess&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDiskAccess&quot;,
    properties: () => ({ location: &quot;West US&quot; }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DiskAccess"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDiskAccess"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span> }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        privateEndpointConnections: {
          type: 'array',
          readOnly: true,
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Resource properties.',
                properties: {
                  privateEndpoint: {
                    description: 'The resource of private end point.',
                    readOnly: true,
                    properties: {
                      id: {
                        readOnly: true,
                        type: 'string',
                        description: 'The ARM identifier for Private Endpoint'
                      }
                    }
                  },
                  privateLinkServiceConnectionState: {
                    description: 'A collection of information about the state of the connection between DiskAccess and Virtual Network.',
                    properties: {
                      status: {
                        description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.',
                        type: 'string',
                        enum: [ 'Pending', 'Approved', 'Rejected' ],
                        'x-ms-enum': {
                          name: 'PrivateEndpointServiceConnectionStatus',
                          modelAsString: true
                        }
                      },
                      description: {
                        type: 'string',
                        description: 'The reason for approval/rejection of the connection.'
                      },
                      actionsRequired: {
                        type: 'string',
                        description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                      }
                    }
                  },
                  provisioningState: {
                    description: 'The provisioning state of the private endpoint connection resource.',
                    type: 'string',
                    readOnly: true,
                    enum: [ 'Succeeded', 'Creating', 'Deleting', 'Failed' ],
                    'x-ms-enum': {
                      name: 'PrivateEndpointConnectionProvisioningState',
                      modelAsString: true
                    }
                  }
                },
                required: [ 'privateLinkServiceConnectionState' ]
              },
              id: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection Id'
              },
              name: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection name'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection type'
              }
            },
            description: 'The Private Endpoint Connection resource.',
            'x-ms-azure-resource': true
          },
          description: 'A readonly collection of private endpoint connections created on the disk. Currently only one endpoint connection is supported.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk access resource provisioning state.'
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the disk access was created.'
        }
      }
    },
    extendedLocation: {
      description: 'The extended location where the disk access will be created. Extended location cannot be changed.',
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
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'disk access resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        privateEndpointConnections: {
          type: 'array',
          readOnly: true,
          items: {
            properties: {
              properties: {
                'x-ms-client-flatten': true,
                description: 'Resource properties.',
                properties: {
                  privateEndpoint: {
                    description: 'The resource of private end point.',
                    readOnly: true,
                    properties: {
                      id: {
                        readOnly: true,
                        type: 'string',
                        description: 'The ARM identifier for Private Endpoint'
                      }
                    }
                  },
                  privateLinkServiceConnectionState: {
                    description: 'A collection of information about the state of the connection between DiskAccess and Virtual Network.',
                    properties: {
                      status: {
                        description: 'Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.',
                        type: 'string',
                        enum: [ 'Pending', 'Approved', 'Rejected' ],
                        'x-ms-enum': {
                          name: 'PrivateEndpointServiceConnectionStatus',
                          modelAsString: true
                        }
                      },
                      description: {
                        type: 'string',
                        description: 'The reason for approval/rejection of the connection.'
                      },
                      actionsRequired: {
                        type: 'string',
                        description: 'A message indicating if changes on the service provider require any updates on the consumer.'
                      }
                    }
                  },
                  provisioningState: {
                    description: 'The provisioning state of the private endpoint connection resource.',
                    type: 'string',
                    readOnly: true,
                    enum: [ 'Succeeded', 'Creating', 'Deleting', 'Failed' ],
                    'x-ms-enum': {
                      name: 'PrivateEndpointConnectionProvisioningState',
                      modelAsString: true
                    }
                  }
                },
                required: [ 'privateLinkServiceConnectionState' ]
              },
              id: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection Id'
              },
              name: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection name'
              },
              type: {
                readOnly: true,
                type: 'string',
                description: 'private endpoint connection type'
              }
            },
            description: 'The Private Endpoint Connection resource.',
            'x-ms-azure-resource': true
          },
          description: 'A readonly collection of private endpoint connections created on the disk. Currently only one endpoint connection is supported.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk access resource provisioning state.'
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the disk access was created.'
        }
      }
    },
    extendedLocation: {
      description: 'The extended location where the disk access will be created. Extended location cannot be changed.',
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
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'disk access resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-02</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/DiskRP/stable/2022-03-02/diskAccess.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

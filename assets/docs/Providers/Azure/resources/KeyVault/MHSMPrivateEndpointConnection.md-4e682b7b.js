// docs/Providers/Azure/resources/KeyVault/MHSMPrivateEndpointConnection.md
var frontmatter = {
	"id": "MHSMPrivateEndpointConnection",
	"title": "MHSMPrivateEndpointConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ManagedHsmPutPrivateEndpointConnection",
			"id": "managed-hsm-put-private-endpoint-connection",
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
var contentHtml = `<h1 id="mhsm-private-endpoint-connection">MHSMPrivateEndpointConnection</h1>
<p>Provides a <strong>MHSMPrivateEndpointConnection</strong> from the <strong>KeyVault</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="managed-hsm-put-private-endpoint-connection">ManagedHsmPutPrivateEndpointConnection</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MHSMPrivateEndpointConnection&quot;,
    group: &quot;KeyVault&quot;,
    name: &quot;myMHSMPrivateEndpointConnection&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;My name is Joe and I'm approving this.&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      privateEndpoint: &quot;myPrivateEndpoint&quot;,
      name: &quot;myManagedHsm&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MHSMPrivateEndpointConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"KeyVault"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMHSMPrivateEndpointConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"My name is Joe and I'm approving this."</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">privateEndpoint</span>: <span class="hljs-string">"myPrivateEndpoint"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myManagedHsm"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PrivateEndpoint.md">PrivateEndpoint</a></li>
<li><a href="../KeyVault/ManagedHsm.md">ManagedHsm</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Resource properties.',
      properties: {
        privateEndpoint: {
          description: 'Properties of the private endpoint object.',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Full identifier of the private endpoint resource.'
            }
          },
          type: 'object'
        },
        privateLinkServiceConnectionState: {
          description: 'Approval state of the private link connection.',
          properties: {
            status: {
              description: 'Indicates whether the connection has been approved, rejected or removed by the key vault owner.',
              type: 'string',
              enum: [ 'Pending', 'Approved', 'Rejected', 'Disconnected' ],
              'x-ms-enum': {
                name: 'PrivateEndpointServiceConnectionStatus',
                modelAsString: true
              }
            },
            description: {
              type: 'string',
              description: 'The reason for approval or rejection.'
            },
            actionsRequired: {
              type: 'string',
              description: 'A message indicating if changes on the service provider require any updates on the consumer.',
              enum: [ 'None' ],
              'x-ms-enum': { name: 'ActionsRequired', modelAsString: true }
            }
          },
          type: 'object'
        },
        provisioningState: {
          description: 'Provisioning state of the private endpoint connection.',
          type: 'string',
          readOnly: true,
          enum: [
            'Succeeded',
            'Creating',
            'Updating',
            'Deleting',
            'Failed',
            'Disconnected'
          ],
          'x-ms-enum': {
            name: 'PrivateEndpointConnectionProvisioningState',
            modelAsString: true
          }
        }
      },
      type: 'object'
    },
    etag: {
      type: 'string',
      description: 'Modified whenever there is a change in the state of private endpoint connection.'
    }
  },
  allOf: [
    {
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'The Azure Resource Manager resource ID for the managed HSM Pool.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the managed HSM Pool.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The resource type of the managed HSM Pool.'
        },
        location: {
          type: 'string',
          description: 'The supported Azure location where the managed HSM Pool should be created.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        sku: {
          description: 'SKU details',
          properties: {
            family: {
              type: 'string',
              description: 'SKU Family of the managed HSM Pool',
              enum: [ 'B' ],
              'x-ms-client-default': 'B',
              'x-ms-enum': { name: 'ManagedHsmSkuFamily', modelAsString: true }
            },
            name: {
              type: 'string',
              description: 'SKU of the managed HSM Pool',
              enum: [ 'Standard_B1', 'Custom_B32' ],
              'x-ms-enum': { name: 'ManagedHsmSkuName', modelAsString: false }
            }
          },
          required: [ 'name', 'family' ],
          type: 'object'
        },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the key vault resource.',
          readOnly: true,
          properties: {
            createdBy: {
              type: 'string',
              description: 'The identity that created the key vault resource.'
            },
            createdByType: {
              description: 'The type of identity that created the key vault resource.',
              type: 'string',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              'x-ms-enum': { name: 'identityType', modelAsString: true }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of the key vault resource creation (UTC).'
            },
            lastModifiedBy: {
              type: 'string',
              description: 'The identity that last modified the key vault resource.'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the key vault resource.',
              type: 'string',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              'x-ms-enum': { name: 'identityType', modelAsString: true }
            },
            lastModifiedAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of the key vault resource last modification (UTC).'
            }
          },
          type: 'object'
        }
      },
      description: 'Managed HSM resource',
      'x-ms-azure-resource': true,
      type: 'object'
    }
  ],
  description: 'Private endpoint connection resource.',
  'x-ms-azure-resource': true,
  type: 'object'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Resource properties.',
      properties: {
        privateEndpoint: {
          description: 'Properties of the private endpoint object.',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Full identifier of the private endpoint resource.'
            }
          },
          type: 'object'
        },
        privateLinkServiceConnectionState: {
          description: 'Approval state of the private link connection.',
          properties: {
            status: {
              description: 'Indicates whether the connection has been approved, rejected or removed by the key vault owner.',
              type: 'string',
              enum: [ 'Pending', 'Approved', 'Rejected', 'Disconnected' ],
              'x-ms-enum': {
                name: 'PrivateEndpointServiceConnectionStatus',
                modelAsString: true
              }
            },
            description: {
              type: 'string',
              description: 'The reason for approval or rejection.'
            },
            actionsRequired: {
              type: 'string',
              description: 'A message indicating if changes on the service provider require any updates on the consumer.',
              enum: [ 'None' ],
              'x-ms-enum': { name: 'ActionsRequired', modelAsString: true }
            }
          },
          type: 'object'
        },
        provisioningState: {
          description: 'Provisioning state of the private endpoint connection.',
          type: 'string',
          readOnly: true,
          enum: [
            'Succeeded',
            'Creating',
            'Updating',
            'Deleting',
            'Failed',
            'Disconnected'
          ],
          'x-ms-enum': {
            name: 'PrivateEndpointConnectionProvisioningState',
            modelAsString: true
          }
        }
      },
      type: 'object'
    },
    etag: {
      type: 'string',
      description: 'Modified whenever there is a change in the state of private endpoint connection.'
    }
  },
  allOf: [
    {
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'The Azure Resource Manager resource ID for the managed HSM Pool.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the managed HSM Pool.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The resource type of the managed HSM Pool.'
        },
        location: {
          type: 'string',
          description: 'The supported Azure location where the managed HSM Pool should be created.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        sku: {
          description: 'SKU details',
          properties: {
            family: {
              type: 'string',
              description: 'SKU Family of the managed HSM Pool',
              enum: [ 'B' ],
              'x-ms-client-default': 'B',
              'x-ms-enum': { name: 'ManagedHsmSkuFamily', modelAsString: true }
            },
            name: {
              type: 'string',
              description: 'SKU of the managed HSM Pool',
              enum: [ 'Standard_B1', 'Custom_B32' ],
              'x-ms-enum': { name: 'ManagedHsmSkuName', modelAsString: false }
            }
          },
          required: [ 'name', 'family' ],
          type: 'object'
        },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the key vault resource.',
          readOnly: true,
          properties: {
            createdBy: {
              type: 'string',
              description: 'The identity that created the key vault resource.'
            },
            createdByType: {
              description: 'The type of identity that created the key vault resource.',
              type: 'string',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              'x-ms-enum': { name: 'identityType', modelAsString: true }
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of the key vault resource creation (UTC).'
            },
            lastModifiedBy: {
              type: 'string',
              description: 'The identity that last modified the key vault resource.'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the key vault resource.',
              type: 'string',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              'x-ms-enum': { name: 'identityType', modelAsString: true }
            },
            lastModifiedAt: {
              type: 'string',
              format: 'date-time',
              description: 'The timestamp of the key vault resource last modification (UTC).'
            }
          },
          type: 'object'
        }
      },
      description: 'Managed HSM resource',
      'x-ms-azure-resource': true,
      type: 'object'
    }
  ],
  description: 'Private endpoint connection resource.',
  'x-ms-azure-resource': true,
  type: 'object'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-07-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/keyvault/resource-manager/Microsoft.KeyVault/stable/2022-07-01/managedHsm.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

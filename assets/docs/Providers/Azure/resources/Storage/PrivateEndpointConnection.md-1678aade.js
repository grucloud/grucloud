// docs/Providers/Azure/resources/Storage/PrivateEndpointConnection.md
var frontmatter = {
	"id": "PrivateEndpointConnection",
	"title": "PrivateEndpointConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "StorageAccountPutPrivateEndpointConnection",
			"id": "storage-account-put-private-endpoint-connection",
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
var contentHtml = `<h1 id="private-endpoint-connection">PrivateEndpointConnection</h1>
<p>Provides a <strong>PrivateEndpointConnection</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="storage-account-put-private-endpoint-connection">StorageAccountPutPrivateEndpointConnection</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PrivateEndpointConnection&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myPrivateEndpointConnection&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;Auto-Approved&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      privateEndpoint: &quot;myPrivateEndpoint&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PrivateEndpointConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPrivateEndpointConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Auto-Approved"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">privateEndpoint</span>: <span class="hljs-string">"myPrivateEndpoint"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PrivateEndpoint.md">PrivateEndpoint</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Resource properties.',
      properties: {
        privateEndpoint: {
          description: 'The resource of private end point.',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'The ARM identifier for Private Endpoint'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'A collection of information about the state of the connection between service consumer and provider.',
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
            actionRequired: {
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
    }
  },
  allOf: [
    {
      title: 'Resource',
      description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
      type: 'object',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'The Private Endpoint Connection resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Resource properties.',
      properties: {
        privateEndpoint: {
          description: 'The resource of private end point.',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'The ARM identifier for Private Endpoint'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'A collection of information about the state of the connection between service consumer and provider.',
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
            actionRequired: {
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
    }
  },
  allOf: [
    {
      title: 'Resource',
      description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
      type: 'object',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  description: 'The Private Endpoint Connection resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/storage.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

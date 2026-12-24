// docs/Providers/Azure/resources/Compute/DiskAccessAPrivateEndpointConnection.md
var frontmatter = {
	"id": "DiskAccessAPrivateEndpointConnection",
	"title": "DiskAccessAPrivateEndpointConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Approve a Private Endpoint Connection under a disk access resource.",
			"id": "approve-a-private-endpoint-connection-under-a-disk-access-resource",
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
var contentHtml = `<h1 id="disk-access-a-private-endpoint-connection">DiskAccessAPrivateEndpointConnection</h1>
<p>Provides a <strong>DiskAccessAPrivateEndpointConnection</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="approve-a-private-endpoint-connection-under-a-disk-access-resource">Approve a Private Endpoint Connection under a disk access resource.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DiskAccessAPrivateEndpointConnection&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDiskAccessAPrivateEndpointConnection&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;Approving myPrivateEndpointConnection&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DiskAccessAPrivateEndpointConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDiskAccessAPrivateEndpointConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Approving myPrivateEndpointConnection"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/DiskAccess.md">DiskAccess</a></li>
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
}
" style="position: relative;">{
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
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-02</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/DiskRP/stable/2022-03-02/diskAccess.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/DocumentDB/PrivateEndpointConnection.md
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
			"value": "Approve or reject a private endpoint connection with a given name.",
			"id": "approve-or-reject-a-private-endpoint-connection-with-a-given-name",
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
<p>Provides a <strong>PrivateEndpointConnection</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="approve-or-reject-a-private-endpoint-connection-with-a-given-name">Approve or reject a private endpoint connection with a given name.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;PrivateEndpointConnection&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myPrivateEndpointConnection&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;Approved by johndoe@contoso.com&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      privateEndpoint: &quot;myPrivateEndpoint&quot;,
      account: &quot;myDatabaseAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"PrivateEndpointConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myPrivateEndpointConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Approved by johndoe@contoso.com"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">privateEndpoint</span>: <span class="hljs-string">"myPrivateEndpoint"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/PrivateEndpoint.md">PrivateEndpoint</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'A private endpoint connection',
  type: 'object',
  properties: {
    properties: {
      description: 'Resource properties.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        privateEndpoint: {
          description: 'Private endpoint which the connection belongs to.',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Resource id of the private endpoint.'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'Connection State of the Private Endpoint Connection.',
          type: 'object',
          properties: {
            status: {
              type: 'string',
              description: 'The private link service connection status.'
            },
            description: {
              type: 'string',
              description: 'The private link service connection description.'
            },
            actionsRequired: {
              type: 'string',
              description: 'Any action that is required beyond basic workflow (approve/ reject/ disconnect)',
              readOnly: true
            }
          }
        },
        groupId: {
          type: 'string',
          description: 'Group id of the private endpoint.'
        },
        provisioningState: {
          type: 'string',
          description: 'Provisioning state of the private endpoint.'
        }
      }
    }
  },
  allOf: [
    {
      title: 'Proxy Resource',
      description: 'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location',
      type: 'object',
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
      ]
    }
  ]
}
" style="position: relative;">{
  description: 'A private endpoint connection',
  type: 'object',
  properties: {
    properties: {
      description: 'Resource properties.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        privateEndpoint: {
          description: 'Private endpoint which the connection belongs to.',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Resource id of the private endpoint.'
            }
          }
        },
        privateLinkServiceConnectionState: {
          description: 'Connection State of the Private Endpoint Connection.',
          type: 'object',
          properties: {
            status: {
              type: 'string',
              description: 'The private link service connection status.'
            },
            description: {
              type: 'string',
              description: 'The private link service connection description.'
            },
            actionsRequired: {
              type: 'string',
              description: 'Any action that is required beyond basic workflow (approve/ reject/ disconnect)',
              readOnly: true
            }
          }
        },
        groupId: {
          type: 'string',
          description: 'Group id of the private endpoint.'
        },
        provisioningState: {
          type: 'string',
          description: 'Provisioning state of the private endpoint.'
        }
      }
    }
  },
  allOf: [
    {
      title: 'Proxy Resource',
      description: 'The resource model definition for a Azure Resource Manager proxy resource. It will not have tags and a location',
      type: 'object',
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
      ]
    }
  ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/stable/2022-05-15/privateEndpointConnection.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

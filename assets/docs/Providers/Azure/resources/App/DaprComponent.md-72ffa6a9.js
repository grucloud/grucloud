// docs/Providers/Azure/resources/App/DaprComponent.md
var frontmatter = {
	"id": "DaprComponent",
	"title": "DaprComponent"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update dapr component",
			"id": "create-or-update-dapr-component",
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
var contentHtml = `<h1 id="dapr-component">DaprComponent</h1>
<p>Provides a <strong>DaprComponent</strong> from the <strong>App</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-dapr-component">Create or update dapr component</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DaprComponent&quot;,
    group: &quot;App&quot;,
    name: &quot;myDaprComponent&quot;,
    properties: () => ({
      properties: {
        componentType: &quot;state.azure.cosmosdb&quot;,
        version: &quot;v1&quot;,
        ignoreErrors: false,
        initTimeout: &quot;50s&quot;,
        secrets: [{ name: &quot;masterkey&quot;, value: &quot;keyvalue&quot; }],
        metadata: [
          { name: &quot;url&quot;, value: &quot;<COSMOS-URL>&quot; },
          { name: &quot;database&quot;, value: &quot;itemsDB&quot; },
          { name: &quot;collection&quot;, value: &quot;items&quot; },
          { name: &quot;masterkey&quot;, secretRef: &quot;masterkey&quot; },
        ],
        scopes: [&quot;container-app-1&quot;, &quot;container-app-2&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      environment: &quot;myManagedEnvironment&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DaprComponent"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"App"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDaprComponent"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">componentType</span>: <span class="hljs-string">"state.azure.cosmosdb"</span>,
        <span class="hljs-attr">version</span>: <span class="hljs-string">"v1"</span>,
        <span class="hljs-attr">ignoreErrors</span>: <span class="hljs-literal">false</span>,
        <span class="hljs-attr">initTimeout</span>: <span class="hljs-string">"50s"</span>,
        <span class="hljs-attr">secrets</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"masterkey"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"keyvalue"</span> }],
        <span class="hljs-attr">metadata</span>: [
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"url"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"&lt;COSMOS-URL&gt;"</span> },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"database"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"itemsDB"</span> },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"collection"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"items"</span> },
          { <span class="hljs-attr">name</span>: <span class="hljs-string">"masterkey"</span>, <span class="hljs-attr">secretRef</span>: <span class="hljs-string">"masterkey"</span> },
        ],
        <span class="hljs-attr">scopes</span>: [<span class="hljs-string">"container-app-1"</span>, <span class="hljs-string">"container-app-2"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">environment</span>: <span class="hljs-string">"myManagedEnvironment"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../App/ManagedEnvironment.md">ManagedEnvironment</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Dapr Component.',
  type: 'object',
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
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
              properties: {
                createdBy: {
                  type: 'string',
                  description: 'The identity that created the resource.'
                },
                createdByType: {
                  type: 'string',
                  description: 'The type of identity that created the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                createdAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource creation (UTC).'
                },
                lastModifiedBy: {
                  type: 'string',
                  description: 'The identity that last modified the resource.'
                },
                lastModifiedByType: {
                  type: 'string',
                  description: 'The type of identity that last modified the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                lastModifiedAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource last modification (UTC)'
                }
              }
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    properties: {
      description: 'Dapr Component resource specific properties',
      type: 'object',
      properties: {
        componentType: { description: 'Component type', type: 'string' },
        version: { description: 'Component version', type: 'string' },
        ignoreErrors: {
          description: 'Boolean describing if the component errors are ignores',
          type: 'boolean'
        },
        initTimeout: { description: 'Initialization timeout', type: 'string' },
        secrets: {
          description: 'Collection of secrets used by a Dapr component',
          type: 'array',
          items: {
            description: 'Secret definition.',
            type: 'object',
            properties: {
              name: { description: 'Secret Name.', type: 'string' },
              value: {
                description: 'Secret Value.',
                type: 'string',
                'x-ms-mutability': [ 'create', 'update' ],
                'x-ms-secret': true
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        metadata: {
          description: 'Component metadata',
          type: 'array',
          items: {
            description: 'Dapr component metadata.',
            type: 'object',
            properties: {
              name: {
                description: 'Metadata property name.',
                type: 'string'
              },
              value: {
                description: 'Metadata property value.',
                type: 'string'
              },
              secretRef: {
                description: 'Name of the Dapr Component secret from which to pull the metadata property value.',
                type: 'string'
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        scopes: {
          description: 'Names of container apps that can use this Dapr component',
          type: 'array',
          items: { type: 'string' }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Dapr Component.',
  type: 'object',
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
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
              properties: {
                createdBy: {
                  type: 'string',
                  description: 'The identity that created the resource.'
                },
                createdByType: {
                  type: 'string',
                  description: 'The type of identity that created the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                createdAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource creation (UTC).'
                },
                lastModifiedBy: {
                  type: 'string',
                  description: 'The identity that last modified the resource.'
                },
                lastModifiedByType: {
                  type: 'string',
                  description: 'The type of identity that last modified the resource.',
                  enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
                  'x-ms-enum': { name: 'createdByType', modelAsString: true }
                },
                lastModifiedAt: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp of resource last modification (UTC)'
                }
              }
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  properties: {
    properties: {
      description: 'Dapr Component resource specific properties',
      type: 'object',
      properties: {
        componentType: { description: 'Component type', type: 'string' },
        version: { description: 'Component version', type: 'string' },
        ignoreErrors: {
          description: 'Boolean describing if the component errors are ignores',
          type: 'boolean'
        },
        initTimeout: { description: 'Initialization timeout', type: 'string' },
        secrets: {
          description: 'Collection of secrets used by a Dapr component',
          type: 'array',
          items: {
            description: 'Secret definition.',
            type: 'object',
            properties: {
              name: { description: 'Secret Name.', type: 'string' },
              value: {
                description: 'Secret Value.',
                type: 'string',
                'x-ms-mutability': [ 'create', 'update' ],
                'x-ms-secret': true
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        metadata: {
          description: 'Component metadata',
          type: 'array',
          items: {
            description: 'Dapr component metadata.',
            type: 'object',
            properties: {
              name: {
                description: 'Metadata property name.',
                type: 'string'
              },
              value: {
                description: 'Metadata property value.',
                type: 'string'
              },
              secretRef: {
                description: 'Name of the Dapr Component secret from which to pull the metadata property value.',
                type: 'string'
              }
            }
          },
          'x-ms-identifiers': [ 'name' ]
        },
        scopes: {
          description: 'Names of container apps that can use this Dapr component',
          type: 'array',
          items: { type: 'string' }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/app/resource-manager/Microsoft.App/stable/2022-03-01/DaprComponents.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

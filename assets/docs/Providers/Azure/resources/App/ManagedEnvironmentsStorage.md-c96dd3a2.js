// docs/Providers/Azure/resources/App/ManagedEnvironmentsStorage.md
var frontmatter = {
	"id": "ManagedEnvironmentsStorage",
	"title": "ManagedEnvironmentsStorage"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update environments storage",
			"id": "create-or-update-environments-storage",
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
var contentHtml = `<h1 id="managed-environments-storage">ManagedEnvironmentsStorage</h1>
<p>Provides a <strong>ManagedEnvironmentsStorage</strong> from the <strong>App</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-environments-storage">Create or update environments storage</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ManagedEnvironmentsStorage&quot;,
    group: &quot;App&quot;,
    name: &quot;myManagedEnvironmentsStorage&quot;,
    properties: () => ({
      properties: {
        azureFile: {
          accountName: &quot;account1&quot;,
          accountKey: &quot;key&quot;,
          shareName: &quot;share1&quot;,
          accessMode: &quot;ReadOnly&quot;,
        },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ManagedEnvironmentsStorage"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"App"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myManagedEnvironmentsStorage"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">azureFile</span>: {
          <span class="hljs-attr">accountName</span>: <span class="hljs-string">"account1"</span>,
          <span class="hljs-attr">accountKey</span>: <span class="hljs-string">"key"</span>,
          <span class="hljs-attr">shareName</span>: <span class="hljs-string">"share1"</span>,
          <span class="hljs-attr">accessMode</span>: <span class="hljs-string">"ReadOnly"</span>,
        },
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
  description: 'Storage resource for managedEnvironment.',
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
      description: 'Storage properties',
      type: 'object',
      properties: {
        azureFile: {
          description: 'Azure file properties',
          type: 'object',
          properties: {
            accountName: {
              description: 'Storage account name for azure file.',
              type: 'string'
            },
            accountKey: {
              description: 'Storage account key for azure file.',
              type: 'string',
              'x-ms-secret': true
            },
            accessMode: {
              description: 'Access mode for storage',
              enum: [ 'ReadOnly', 'ReadWrite' ],
              type: 'string',
              'x-ms-enum': { name: 'AccessMode', modelAsString: true }
            },
            shareName: { description: 'Azure file share name.', type: 'string' }
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Storage resource for managedEnvironment.',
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
      description: 'Storage properties',
      type: 'object',
      properties: {
        azureFile: {
          description: 'Azure file properties',
          type: 'object',
          properties: {
            accountName: {
              description: 'Storage account name for azure file.',
              type: 'string'
            },
            accountKey: {
              description: 'Storage account key for azure file.',
              type: 'string',
              'x-ms-secret': true
            },
            accessMode: {
              description: 'Access mode for storage',
              enum: [ 'ReadOnly', 'ReadWrite' ],
              type: 'string',
              'x-ms-enum': { name: 'AccessMode', modelAsString: true }
            },
            shareName: { description: 'Azure file share name.', type: 'string' }
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/app/resource-manager/Microsoft.App/stable/2022-03-01/ManagedEnvironmentsStorages.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

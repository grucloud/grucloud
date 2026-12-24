// docs/Providers/Azure/resources/App/ContainerAppsSourceControl.md
var frontmatter = {
	"id": "ContainerAppsSourceControl",
	"title": "ContainerAppsSourceControl"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or Update Container App SourceControl",
			"id": "create-or-update-container-app-source-control",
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
var contentHtml = `<h1 id="container-apps-source-control">ContainerAppsSourceControl</h1>
<p>Provides a <strong>ContainerAppsSourceControl</strong> from the <strong>App</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-container-app-source-control">Create or Update Container App SourceControl</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ContainerAppsSourceControl&quot;,
    group: &quot;App&quot;,
    name: &quot;myContainerAppsSourceControl&quot;,
    properties: () => ({
      properties: {
        repoUrl: &quot;https://github.com/xwang971/ghatest&quot;,
        branch: &quot;master&quot;,
        githubActionConfiguration: {
          registryInfo: {
            registryUrl: &quot;xwang971reg.azurecr.io&quot;,
            registryUserName: &quot;xwang971reg&quot;,
            registryPassword: &quot;<registrypassword>&quot;,
          },
          azureCredentials: {
            clientId: &quot;<clientid>&quot;,
            clientSecret: &quot;<clientsecret>&quot;,
            tenantId: &quot;<tenantid>&quot;,
          },
          contextPath: &quot;./&quot;,
          image: &quot;image/tag&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      containerApp: &quot;myContainerApp&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ContainerAppsSourceControl"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"App"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myContainerAppsSourceControl"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">repoUrl</span>: <span class="hljs-string">"https://github.com/xwang971/ghatest"</span>,
        <span class="hljs-attr">branch</span>: <span class="hljs-string">"master"</span>,
        <span class="hljs-attr">githubActionConfiguration</span>: {
          <span class="hljs-attr">registryInfo</span>: {
            <span class="hljs-attr">registryUrl</span>: <span class="hljs-string">"xwang971reg.azurecr.io"</span>,
            <span class="hljs-attr">registryUserName</span>: <span class="hljs-string">"xwang971reg"</span>,
            <span class="hljs-attr">registryPassword</span>: <span class="hljs-string">"&lt;registrypassword&gt;"</span>,
          },
          <span class="hljs-attr">azureCredentials</span>: {
            <span class="hljs-attr">clientId</span>: <span class="hljs-string">"&lt;clientid&gt;"</span>,
            <span class="hljs-attr">clientSecret</span>: <span class="hljs-string">"&lt;clientsecret&gt;"</span>,
            <span class="hljs-attr">tenantId</span>: <span class="hljs-string">"&lt;tenantid&gt;"</span>,
          },
          <span class="hljs-attr">contextPath</span>: <span class="hljs-string">"./"</span>,
          <span class="hljs-attr">image</span>: <span class="hljs-string">"image/tag"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">containerApp</span>: <span class="hljs-string">"myContainerApp"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../App/ContainerApp.md">ContainerApp</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Container App SourceControl.',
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
      description: 'SourceControl resource specific properties',
      type: 'object',
      properties: {
        operationState: {
          description: 'Current provisioning State of the operation',
          enum: [ 'InProgress', 'Succeeded', 'Failed', 'Canceled' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'SourceControlOperationState', modelAsString: true }
        },
        repoUrl: {
          description: 'The repo url which will be integrated to ContainerApp.',
          type: 'string'
        },
        branch: {
          description: 'The branch which will trigger the auto deployment',
          type: 'string'
        },
        githubActionConfiguration: {
          description: 'Container App Revision Template with all possible settings and the\\n' +
            'defaults if user did not provide them. The defaults are populated\\n' +
            'as they were at the creation time',
          type: 'object',
          properties: {
            registryInfo: {
              description: 'Registry configurations.',
              type: 'object',
              properties: {
                registryUrl: { description: 'registry server Url.', type: 'string' },
                registryUserName: { description: 'registry username.', type: 'string' },
                registryPassword: {
                  description: 'registry secret.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                }
              }
            },
            azureCredentials: {
              description: 'AzureCredentials configurations.',
              type: 'object',
              properties: {
                clientId: {
                  description: 'Client Id.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                clientSecret: {
                  description: 'Client Secret.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                tenantId: {
                  description: 'Tenant Id.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                subscriptionId: { description: 'Subscription Id.', type: 'string' }
              }
            },
            contextPath: { description: 'Context path', type: 'string' },
            image: { description: 'Image name', type: 'string' },
            publishType: { description: 'Code or Image', type: 'string' },
            os: { description: 'Operation system', type: 'string' },
            runtimeStack: { description: 'Runtime stack', type: 'string' },
            runtimeVersion: { description: 'Runtime version', type: 'string' }
          }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Container App SourceControl.',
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
      description: 'SourceControl resource specific properties',
      type: 'object',
      properties: {
        operationState: {
          description: 'Current provisioning State of the operation',
          enum: [ 'InProgress', 'Succeeded', 'Failed', 'Canceled' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'SourceControlOperationState', modelAsString: true }
        },
        repoUrl: {
          description: 'The repo url which will be integrated to ContainerApp.',
          type: 'string'
        },
        branch: {
          description: 'The branch which will trigger the auto deployment',
          type: 'string'
        },
        githubActionConfiguration: {
          description: 'Container App Revision Template with all possible settings and the\\n' +
            'defaults if user did not provide them. The defaults are populated\\n' +
            'as they were at the creation time',
          type: 'object',
          properties: {
            registryInfo: {
              description: 'Registry configurations.',
              type: 'object',
              properties: {
                registryUrl: { description: 'registry server Url.', type: 'string' },
                registryUserName: { description: 'registry username.', type: 'string' },
                registryPassword: {
                  description: 'registry secret.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                }
              }
            },
            azureCredentials: {
              description: 'AzureCredentials configurations.',
              type: 'object',
              properties: {
                clientId: {
                  description: 'Client Id.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                clientSecret: {
                  description: 'Client Secret.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                tenantId: {
                  description: 'Tenant Id.',
                  type: 'string',
                  'x-ms-mutability': [ 'create', 'update' ],
                  'x-ms-secret': true
                },
                subscriptionId: { description: 'Subscription Id.', type: 'string' }
              }
            },
            contextPath: { description: 'Context path', type: 'string' },
            image: { description: 'Image name', type: 'string' },
            publishType: { description: 'Code or Image', type: 'string' },
            os: { description: 'Operation system', type: 'string' },
            runtimeStack: { description: 'Runtime stack', type: 'string' },
            runtimeVersion: { description: 'Runtime version', type: 'string' }
          }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/app/resource-manager/Microsoft.App/stable/2022-03-01/SourceControls.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

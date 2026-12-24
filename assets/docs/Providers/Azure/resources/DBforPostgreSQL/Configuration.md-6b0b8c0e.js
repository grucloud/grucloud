// docs/Providers/Azure/resources/DBforPostgreSQL/Configuration.md
var frontmatter = {
	"id": "Configuration",
	"title": "Configuration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update a user configuration",
			"id": "update-a-user-configuration",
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
var contentHtml = `<h1 id="configuration">Configuration</h1>
<p>Provides a <strong>Configuration</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-a-user-configuration">Update a user configuration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Configuration&quot;,
    group: &quot;DBforPostgreSQL&quot;,
    name: &quot;myConfiguration&quot;,
    properties: () => ({
      properties: { value: &quot;on&quot;, source: &quot;user-override&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      server: &quot;myFlexibleServer&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Configuration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DBforPostgreSQL"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConfiguration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">value</span>: <span class="hljs-string">"on"</span>, <span class="hljs-attr">source</span>: <span class="hljs-string">"user-override"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">server</span>: <span class="hljs-string">"myFlexibleServer"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DBforPostgreSQL/FlexibleServer.md">FlexibleServer</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of a configuration.',
      properties: {
        value: { type: 'string', description: 'Value of the configuration.' },
        description: {
          type: 'string',
          readOnly: true,
          description: 'Description of the configuration.'
        },
        defaultValue: {
          type: 'string',
          readOnly: true,
          description: 'Default value of the configuration.'
        },
        dataType: {
          type: 'string',
          readOnly: true,
          description: 'Data type of the configuration.',
          enum: [ 'Boolean', 'Numeric', 'Integer', 'Enumeration' ],
          'x-ms-enum': { name: 'ConfigurationDataType', modelAsString: true }
        },
        allowedValues: {
          type: 'string',
          readOnly: true,
          description: 'Allowed values of the configuration.'
        },
        source: { type: 'string', description: 'Source of the configuration.' },
        isDynamicConfig: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration dynamic or static.'
        },
        isReadOnly: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration read-only or not.'
        },
        isConfigPendingRestart: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration is pending restart or not.'
        },
        unit: {
          type: 'string',
          readOnly: true,
          description: 'Configuration unit.'
        },
        documentationLink: {
          type: 'string',
          readOnly: true,
          description: 'Configuration documentation link.'
        }
      }
    },
    systemData: {
      readOnly: true,
      description: 'The system metadata relating to this resource.',
      type: 'object',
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
  ],
  description: 'Represents a Configuration.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of a configuration.',
      properties: {
        value: { type: 'string', description: 'Value of the configuration.' },
        description: {
          type: 'string',
          readOnly: true,
          description: 'Description of the configuration.'
        },
        defaultValue: {
          type: 'string',
          readOnly: true,
          description: 'Default value of the configuration.'
        },
        dataType: {
          type: 'string',
          readOnly: true,
          description: 'Data type of the configuration.',
          enum: [ 'Boolean', 'Numeric', 'Integer', 'Enumeration' ],
          'x-ms-enum': { name: 'ConfigurationDataType', modelAsString: true }
        },
        allowedValues: {
          type: 'string',
          readOnly: true,
          description: 'Allowed values of the configuration.'
        },
        source: { type: 'string', description: 'Source of the configuration.' },
        isDynamicConfig: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration dynamic or static.'
        },
        isReadOnly: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration read-only or not.'
        },
        isConfigPendingRestart: {
          type: 'boolean',
          readOnly: true,
          description: 'Configuration is pending restart or not.'
        },
        unit: {
          type: 'string',
          readOnly: true,
          description: 'Configuration unit.'
        },
        documentationLink: {
          type: 'string',
          readOnly: true,
          description: 'Configuration documentation link.'
        }
      }
    },
    systemData: {
      readOnly: true,
      description: 'The system metadata relating to this resource.',
      type: 'object',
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
  ],
  description: 'Represents a Configuration.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2021-06-01/postgresql.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

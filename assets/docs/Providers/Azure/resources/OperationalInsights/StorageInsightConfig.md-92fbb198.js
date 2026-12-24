// docs/Providers/Azure/resources/OperationalInsights/StorageInsightConfig.md
var frontmatter = {
	"id": "StorageInsightConfig",
	"title": "StorageInsightConfig"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "StorageInsightsCreate",
			"id": "storage-insights-create",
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
var contentHtml = `<h1 id="storage-insight-config">StorageInsightConfig</h1>
<p>Provides a <strong>StorageInsightConfig</strong> from the <strong>OperationalInsights</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="storage-insights-create">StorageInsightsCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;StorageInsightConfig&quot;,
    group: &quot;OperationalInsights&quot;,
    name: &quot;myStorageInsightConfig&quot;,
    properties: () => ({
      properties: {
        containers: [&quot;wad-iis-logfiles&quot;],
        tables: [&quot;WADWindowsEventLogsTable&quot;, &quot;LinuxSyslogVer2v0&quot;],
        storageAccount: {
          id: &quot;/subscriptions/00000000-0000-0000-0000-000000000005/resourcegroups/OIAutoRest6987/providers/microsoft.storage/storageaccounts/AzTestFakeSA9945&quot;,
          key: &quot;1234&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      linkedStorageAccount: &quot;myLinkedStorageAccount&quot;,
      workspace: &quot;myWorkspace&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"StorageInsightConfig"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"OperationalInsights"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myStorageInsightConfig"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">containers</span>: [<span class="hljs-string">"wad-iis-logfiles"</span>],
        <span class="hljs-attr">tables</span>: [<span class="hljs-string">"WADWindowsEventLogsTable"</span>, <span class="hljs-string">"LinuxSyslogVer2v0"</span>],
        <span class="hljs-attr">storageAccount</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/00000000-0000-0000-0000-000000000005/resourcegroups/OIAutoRest6987/providers/microsoft.storage/storageaccounts/AzTestFakeSA9945"</span>,
          <span class="hljs-attr">key</span>: <span class="hljs-string">"1234"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">linkedStorageAccount</span>: <span class="hljs-string">"myLinkedStorageAccount"</span>,
      <span class="hljs-attr">workspace</span>: <span class="hljs-string">"myWorkspace"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/LinkedStorageAccount.md">LinkedStorageAccount</a></li>
<li><a href="../OperationalInsights/Workspace.md">Workspace</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Storage insight properties.',
      properties: {
        containers: {
          type: 'array',
          items: { type: 'string' },
          description: 'The names of the blob containers that the workspace should read'
        },
        tables: {
          type: 'array',
          items: { type: 'string' },
          description: 'The names of the Azure tables that the workspace should read'
        },
        storageAccount: {
          description: 'The storage account connection details',
          properties: {
            id: {
              type: 'string',
              description: 'The Azure Resource Manager ID of the storage account resource.'
            },
            key: { type: 'string', description: 'The storage account key.' }
          },
          required: [ 'id', 'key' ]
        },
        status: {
          description: 'The status of the storage insight',
          readOnly: true,
          properties: {
            state: {
              type: 'string',
              description: 'The state of the storage insight connection to the workspace',
              enum: [ 'OK', 'ERROR' ],
              'x-ms-enum': { name: 'StorageInsightState', modelAsString: true }
            },
            description: {
              type: 'string',
              description: 'Description of the state of the storage insight.'
            }
          },
          required: [ 'state' ]
        }
      },
      required: [ 'storageAccount' ]
    },
    eTag: { type: 'string', description: 'The ETag of the storage insight.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      'x-ms-mutability': [ 'read', 'create', 'update' ],
      description: 'Resource tags.'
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
  description: 'The top level storage insight resource container.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Storage insight properties.',
      properties: {
        containers: {
          type: 'array',
          items: { type: 'string' },
          description: 'The names of the blob containers that the workspace should read'
        },
        tables: {
          type: 'array',
          items: { type: 'string' },
          description: 'The names of the Azure tables that the workspace should read'
        },
        storageAccount: {
          description: 'The storage account connection details',
          properties: {
            id: {
              type: 'string',
              description: 'The Azure Resource Manager ID of the storage account resource.'
            },
            key: { type: 'string', description: 'The storage account key.' }
          },
          required: [ 'id', 'key' ]
        },
        status: {
          description: 'The status of the storage insight',
          readOnly: true,
          properties: {
            state: {
              type: 'string',
              description: 'The state of the storage insight connection to the workspace',
              enum: [ 'OK', 'ERROR' ],
              'x-ms-enum': { name: 'StorageInsightState', modelAsString: true }
            },
            description: {
              type: 'string',
              description: 'Description of the state of the storage insight.'
            }
          },
          required: [ 'state' ]
        }
      },
      required: [ 'storageAccount' ]
    },
    eTag: { type: 'string', description: 'The ETag of the storage insight.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      'x-ms-mutability': [ 'read', 'create', 'update' ],
      description: 'Resource tags.'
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
  description: 'The top level storage insight resource container.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2020-08-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/stable/2020-08-01/StorageInsightConfigs.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

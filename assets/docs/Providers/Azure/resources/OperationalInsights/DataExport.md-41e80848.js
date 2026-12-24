// docs/Providers/Azure/resources/OperationalInsights/DataExport.md
var frontmatter = {
	"id": "DataExport",
	"title": "DataExport"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "DataExportCreate",
			"id": "data-export-create",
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
var contentHtml = `<h1 id="data-export">DataExport</h1>
<p>Provides a <strong>DataExport</strong> from the <strong>OperationalInsights</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="data-export-create">DataExportCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DataExport&quot;,
    group: &quot;OperationalInsights&quot;,
    name: &quot;myDataExport&quot;,
    properties: () => ({
      properties: {
        destination: {
          resourceId:
            &quot;/subscriptions/192b9f85-a39a-4276-b96d-d5cd351703f9/resourceGroups/OIAutoRest1234/providers/Microsoft.EventHub/namespaces/test&quot;,
        },
        tableNames: [&quot;Heartbeat&quot;],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      workspace: &quot;myWorkspace&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DataExport"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"OperationalInsights"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDataExport"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">destination</span>: {
          <span class="hljs-attr">resourceId</span>:
            <span class="hljs-string">"/subscriptions/192b9f85-a39a-4276-b96d-d5cd351703f9/resourceGroups/OIAutoRest1234/providers/Microsoft.EventHub/namespaces/test"</span>,
        },
        <span class="hljs-attr">tableNames</span>: [<span class="hljs-string">"Heartbeat"</span>],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">workspace</span>: <span class="hljs-string">"myWorkspace"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/Workspace.md">Workspace</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'data export properties.',
      properties: {
        dataExportId: { type: 'string', description: 'The data export rule ID.' },
        tableNames: {
          type: 'array',
          items: { type: 'string' },
          description: 'An array of tables to export, for example: [“Heartbeat, SecurityEvent”].'
        },
        destination: {
          description: 'destination properties.',
          'x-ms-client-flatten': true,
          properties: {
            resourceId: {
              type: 'string',
              description: 'The destination resource ID. This can be copied from the Properties entry of the destination resource in Azure.'
            },
            type: {
              type: 'string',
              readOnly: true,
              description: 'The type of the destination resource',
              enum: [ 'StorageAccount', 'EventHub' ],
              'x-ms-enum': { name: 'type', modelAsString: true }
            },
            metaData: {
              description: 'destination meta data.',
              'x-ms-client-flatten': true,
              properties: {
                eventHubName: {
                  type: 'string',
                  description: 'Optional. Allows to define an Event Hub name. Not applicable when destination is Storage Account.'
                }
              }
            }
          },
          required: [ 'resourceId' ]
        },
        enable: { type: 'boolean', description: 'Active when enabled.' },
        createdDate: {
          type: 'string',
          description: 'The latest data export rule modification time.'
        },
        lastModifiedDate: {
          type: 'string',
          description: 'Date and time when the export was last modified.'
        }
      },
      required: [ 'tableNames' ]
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
  description: 'The top level data export resource container.',
  'x-ms-azure-resource': true
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'data export properties.',
      properties: {
        dataExportId: { type: 'string', description: 'The data export rule ID.' },
        tableNames: {
          type: 'array',
          items: { type: 'string' },
          description: 'An array of tables to export, for example: [“Heartbeat, SecurityEvent”].'
        },
        destination: {
          description: 'destination properties.',
          'x-ms-client-flatten': true,
          properties: {
            resourceId: {
              type: 'string',
              description: 'The destination resource ID. This can be copied from the Properties entry of the destination resource in Azure.'
            },
            type: {
              type: 'string',
              readOnly: true,
              description: 'The type of the destination resource',
              enum: [ 'StorageAccount', 'EventHub' ],
              'x-ms-enum': { name: 'type', modelAsString: true }
            },
            metaData: {
              description: 'destination meta data.',
              'x-ms-client-flatten': true,
              properties: {
                eventHubName: {
                  type: 'string',
                  description: 'Optional. Allows to define an Event Hub name. Not applicable when destination is Storage Account.'
                }
              }
            }
          },
          required: [ 'resourceId' ]
        },
        enable: { type: 'boolean', description: 'Active when enabled.' },
        createdDate: {
          type: 'string',
          description: 'The latest data export rule modification time.'
        },
        lastModifiedDate: {
          type: 'string',
          description: 'Date and time when the export was last modified.'
        }
      },
      required: [ 'tableNames' ]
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
  description: 'The top level data export resource container.',
  'x-ms-azure-resource': true
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2020-08-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/stable/2020-08-01/DataExports.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

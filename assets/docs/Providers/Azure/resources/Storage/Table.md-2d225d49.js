// docs/Providers/Azure/resources/Storage/Table.md
var frontmatter = {
	"id": "Table",
	"title": "Table"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "TableOperationPut",
			"id": "table-operation-put",
			"level": 3,
			"children": []
		}, {
			"value": "TableOperationPutOrPatchAcls",
			"id": "table-operation-put-or-patch-acls",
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
var contentHtml = `<h1 id="table">Table</h1>
<p>Provides a <strong>Table</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="table-operation-put">TableOperationPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Table&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myTable&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Table"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTable"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="table-operation-put-or-patch-acls">TableOperationPutOrPatchAcls</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Table&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myTable&quot;,
    properties: () => ({
      properties: {
        signedIdentifiers: [
          {
            id: &quot;MTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTI&quot;,
            accessPolicy: {
              startTime: &quot;2022-03-17T08:49:37.0000000Z&quot;,
              expiryTime: &quot;2022-03-20T08:49:37.0000000Z&quot;,
              permission: &quot;raud&quot;,
            },
          },
          {
            id: &quot;PTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODklMTI&quot;,
            accessPolicy: {
              startTime: &quot;2022-03-17T08:49:37.0000000Z&quot;,
              expiryTime: &quot;2022-03-20T08:49:37.0000000Z&quot;,
              permission: &quot;rad&quot;,
            },
          },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Table"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTable"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">signedIdentifiers</span>: [
          {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"MTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODkwMTI"</span>,
            <span class="hljs-attr">accessPolicy</span>: {
              <span class="hljs-attr">startTime</span>: <span class="hljs-string">"2022-03-17T08:49:37.0000000Z"</span>,
              <span class="hljs-attr">expiryTime</span>: <span class="hljs-string">"2022-03-20T08:49:37.0000000Z"</span>,
              <span class="hljs-attr">permission</span>: <span class="hljs-string">"raud"</span>,
            },
          },
          {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"PTIzNDU2Nzg5MDEyMzQ1Njc4OTAxMjM0NTY3ODklMTI"</span>,
            <span class="hljs-attr">accessPolicy</span>: {
              <span class="hljs-attr">startTime</span>: <span class="hljs-string">"2022-03-17T08:49:37.0000000Z"</span>,
              <span class="hljs-attr">expiryTime</span>: <span class="hljs-string">"2022-03-20T08:49:37.0000000Z"</span>,
              <span class="hljs-attr">permission</span>: <span class="hljs-string">"rad"</span>,
            },
          },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'TableProperties',
      description: 'Table resource properties.',
      properties: {
        tableName: {
          type: 'string',
          readOnly: true,
          description: 'Table name under the specified account'
        },
        signedIdentifiers: {
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'unique-64-character-value of the stored access policy.'
              },
              accessPolicy: {
                description: 'Access policy',
                properties: {
                  startTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Start time of the access policy'
                  },
                  expiryTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Expiry time of the access policy'
                  },
                  permission: {
                    type: 'string',
                    description: &quot;Required. List of abbreviated permissions. Supported permission values include 'r','a','u','d'&quot;
                  }
                },
                required: [ 'permission' ],
                type: 'object'
              }
            },
            required: [ 'id' ],
            type: 'object',
            description: 'Object to set Table Access Policy.'
          },
          description: 'List of stored access policies specified on the table.'
        }
      }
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
  description: 'Properties of the table, including Id, resource name, resource type.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'TableProperties',
      description: 'Table resource properties.',
      properties: {
        tableName: {
          type: 'string',
          readOnly: true,
          description: 'Table name under the specified account'
        },
        signedIdentifiers: {
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'unique-64-character-value of the stored access policy.'
              },
              accessPolicy: {
                description: 'Access policy',
                properties: {
                  startTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Start time of the access policy'
                  },
                  expiryTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Expiry time of the access policy'
                  },
                  permission: {
                    type: 'string',
                    description: "Required. List of abbreviated permissions. Supported permission values include 'r','a','u','d'"
                  }
                },
                required: [ 'permission' ],
                type: 'object'
              }
            },
            required: [ 'id' ],
            type: 'object',
            description: 'Object to set Table Access Policy.'
          },
          description: 'List of stored access policies specified on the table.'
        }
      }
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
  description: 'Properties of the table, including Id, resource name, resource type.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/table.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/OperationalInsights/SavedSearch.md
var frontmatter = {
	"id": "SavedSearch",
	"title": "SavedSearch"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "SavedSearchCreateOrUpdate",
			"id": "saved-search-create-or-update",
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
var contentHtml = `<h1 id="saved-search">SavedSearch</h1>
<p>Provides a <strong>SavedSearch</strong> from the <strong>OperationalInsights</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="saved-search-create-or-update">SavedSearchCreateOrUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SavedSearch&quot;,
    group: &quot;OperationalInsights&quot;,
    name: &quot;mySavedSearch&quot;,
    properties: () => ({
      properties: {
        category: &quot;Saved Search Test Category&quot;,
        displayName: &quot;Create or Update Saved Search Test&quot;,
        version: 2,
        functionAlias: &quot;heartbeat_func&quot;,
        functionParameters: &quot;a:int=1&quot;,
        query: &quot;Heartbeat | summarize Count() by Computer | take a&quot;,
        tags: [{ name: &quot;Group&quot;, value: &quot;Computer&quot; }],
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SavedSearch"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"OperationalInsights"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySavedSearch"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">category</span>: <span class="hljs-string">"Saved Search Test Category"</span>,
        <span class="hljs-attr">displayName</span>: <span class="hljs-string">"Create or Update Saved Search Test"</span>,
        <span class="hljs-attr">version</span>: <span class="hljs-number">2</span>,
        <span class="hljs-attr">functionAlias</span>: <span class="hljs-string">"heartbeat_func"</span>,
        <span class="hljs-attr">functionParameters</span>: <span class="hljs-string">"a:int=1"</span>,
        <span class="hljs-attr">query</span>: <span class="hljs-string">"Heartbeat | summarize Count() by Computer | take a"</span>,
        <span class="hljs-attr">tags</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"Group"</span>, <span class="hljs-attr">value</span>: <span class="hljs-string">"Computer"</span> }],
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
    etag: {
      type: 'string',
      description: 'The ETag of the saved search. To override an existing saved search, use &quot;*&quot; or specify the current Etag'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the saved search.',
      properties: {
        category: {
          type: 'string',
          description: 'The category of the saved search. This helps the user to find a saved search faster. '
        },
        displayName: { type: 'string', description: 'Saved search display name.' },
        query: {
          type: 'string',
          description: 'The query expression for the saved search.'
        },
        functionAlias: {
          type: 'string',
          description: 'The function alias if query serves as a function.'
        },
        functionParameters: {
          type: 'string',
          description: &quot;The optional function parameters if query serves as a function. Value should be in the following format: 'param-name1:type1 = default_value1, param-name2:type2 = default_value2'. For more examples and proper syntax please refer to https://docs.microsoft.com/en-us/azure/kusto/query/functions/user-defined-functions.&quot;
        },
        version: {
          type: 'integer',
          format: 'int64',
          description: 'The version number of the query language. The current version is 2 and is the default.'
        },
        tags: {
          type: 'array',
          items: {
            properties: {
              name: { type: 'string', description: 'The tag name.' },
              value: { type: 'string', description: 'The tag value.' }
            },
            required: [ 'name', 'value' ],
            description: 'A tag of a saved search.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The tags attached to the saved search.'
        }
      },
      required: [ 'category', 'displayName', 'query' ]
    }
  },
  required: [ 'properties' ],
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
  description: 'Value object for saved search results.'
}
" style="position: relative;">{
  properties: {
    etag: {
      type: 'string',
      description: 'The ETag of the saved search. To override an existing saved search, use "*" or specify the current Etag'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'The properties of the saved search.',
      properties: {
        category: {
          type: 'string',
          description: 'The category of the saved search. This helps the user to find a saved search faster. '
        },
        displayName: { type: 'string', description: 'Saved search display name.' },
        query: {
          type: 'string',
          description: 'The query expression for the saved search.'
        },
        functionAlias: {
          type: 'string',
          description: 'The function alias if query serves as a function.'
        },
        functionParameters: {
          type: 'string',
          description: "The optional function parameters if query serves as a function. Value should be in the following format: 'param-name1:type1 = default_value1, param-name2:type2 = default_value2'. For more examples and proper syntax please refer to https://docs.microsoft.com/en-us/azure/kusto/query/functions/user-defined-functions."
        },
        version: {
          type: 'integer',
          format: 'int64',
          description: 'The version number of the query language. The current version is 2 and is the default.'
        },
        tags: {
          type: 'array',
          items: {
            properties: {
              name: { type: 'string', description: 'The tag name.' },
              value: { type: 'string', description: 'The tag value.' }
            },
            required: [ 'name', 'value' ],
            description: 'A tag of a saved search.'
          },
          'x-ms-identifiers': [ 'name' ],
          description: 'The tags attached to the saved search.'
        }
      },
      required: [ 'category', 'displayName', 'query' ]
    }
  },
  required: [ 'properties' ],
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
  description: 'Value object for saved search results.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2020-08-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/stable/2020-08-01/SavedSearches.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

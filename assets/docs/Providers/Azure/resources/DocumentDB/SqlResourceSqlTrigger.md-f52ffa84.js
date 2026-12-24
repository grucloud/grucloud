// docs/Providers/Azure/resources/DocumentDB/SqlResourceSqlTrigger.md
var frontmatter = {
	"id": "SqlResourceSqlTrigger",
	"title": "SqlResourceSqlTrigger"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBSqlTriggerCreateUpdate",
			"id": "cosmos-db-sql-trigger-create-update",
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
var contentHtml = `<h1 id="sql-resource-sql-trigger">SqlResourceSqlTrigger</h1>
<p>Provides a <strong>SqlResourceSqlTrigger</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-sql-trigger-create-update">CosmosDBSqlTriggerCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;SqlResourceSqlTrigger&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;mySqlResourceSqlTrigger&quot;,
    properties: () => ({
      properties: {
        resource: {
          id: &quot;triggerName&quot;,
          body: &quot;body&quot;,
          triggerType: &quot;triggerType&quot;,
          triggerOperation: &quot;triggerOperation&quot;,
        },
        options: {},
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      database: &quot;mySqlResourceSqlDatabase&quot;,
      container: &quot;mySqlResourceSqlContainer&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"SqlResourceSqlTrigger"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySqlResourceSqlTrigger"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"triggerName"</span>,
          <span class="hljs-attr">body</span>: <span class="hljs-string">"body"</span>,
          <span class="hljs-attr">triggerType</span>: <span class="hljs-string">"triggerType"</span>,
          <span class="hljs-attr">triggerOperation</span>: <span class="hljs-string">"triggerOperation"</span>,
        },
        <span class="hljs-attr">options</span>: {},
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">database</span>: <span class="hljs-string">"mySqlResourceSqlDatabase"</span>,
      <span class="hljs-attr">container</span>: <span class="hljs-string">"mySqlResourceSqlContainer"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/SqlResourceSqlDatabase.md">SqlResourceSqlDatabase</a></li>
<li><a href="../DocumentDB/SqlResourceSqlContainer.md">SqlResourceSqlContainer</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to create and update Cosmos DB trigger.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB trigger.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a trigger',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB SQL trigger'
            },
            body: { type: 'string', description: 'Body of the Trigger' },
            triggerType: {
              type: 'string',
              enum: [ 'Pre', 'Post' ],
              description: 'Type of the Trigger',
              'x-ms-enum': { name: 'triggerType', modelAsString: true }
            },
            triggerOperation: {
              type: 'string',
              enum: [ 'All', 'Create', 'Update', 'Delete', 'Replace' ],
              description: 'The operation the trigger is associated with',
              'x-ms-enum': { name: 'triggerOperation', modelAsString: true }
            }
          },
          required: [ 'id' ]
        },
        options: {
          description: 'A key-value pair of options to be applied for the request. This corresponds to the headers sent with the request.',
          type: 'object',
          properties: {
            throughput: {
              type: 'integer',
              description: 'Request Units per second. For example, &quot;throughput&quot;: 10000.'
            },
            autoscaleSettings: {
              description: 'Specifies the Autoscale settings.',
              type: 'object',
              properties: {
                maxThroughput: {
                  type: 'integer',
                  description: 'Represents maximum throughput, the resource can scale up to.'
                }
              }
            }
          }
        }
      },
      required: [ 'resource' ]
    }
  },
  allOf: [
    {
      type: 'object',
      description: 'The core properties of ARM resources.',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'The unique resource identifier of the ARM resource.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the ARM resource.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of Azure resource.'
        },
        location: {
          type: 'string',
          description: 'The location of the resource group to which the resource belongs.'
        },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with &quot;defaultExperience&quot;: &quot;Cassandra&quot;. Current &quot;defaultExperience&quot; values also include &quot;Table&quot;, &quot;Graph&quot;, &quot;DocumentDB&quot;, and &quot;MongoDB&quot;.'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  required: [ 'properties' ]
}
" style="position: relative;">{
  description: 'Parameters to create and update Cosmos DB trigger.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB trigger.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a trigger',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB SQL trigger'
            },
            body: { type: 'string', description: 'Body of the Trigger' },
            triggerType: {
              type: 'string',
              enum: [ 'Pre', 'Post' ],
              description: 'Type of the Trigger',
              'x-ms-enum': { name: 'triggerType', modelAsString: true }
            },
            triggerOperation: {
              type: 'string',
              enum: [ 'All', 'Create', 'Update', 'Delete', 'Replace' ],
              description: 'The operation the trigger is associated with',
              'x-ms-enum': { name: 'triggerOperation', modelAsString: true }
            }
          },
          required: [ 'id' ]
        },
        options: {
          description: 'A key-value pair of options to be applied for the request. This corresponds to the headers sent with the request.',
          type: 'object',
          properties: {
            throughput: {
              type: 'integer',
              description: 'Request Units per second. For example, "throughput": 10000.'
            },
            autoscaleSettings: {
              description: 'Specifies the Autoscale settings.',
              type: 'object',
              properties: {
                maxThroughput: {
                  type: 'integer',
                  description: 'Represents maximum throughput, the resource can scale up to.'
                }
              }
            }
          }
        }
      },
      required: [ 'resource' ]
    }
  },
  allOf: [
    {
      type: 'object',
      description: 'The core properties of ARM resources.',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'The unique resource identifier of the ARM resource.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the ARM resource.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of Azure resource.'
        },
        location: {
          type: 'string',
          description: 'The location of the resource group to which the resource belongs.'
        },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  required: [ 'properties' ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/stable/2022-05-15/cosmos-db.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

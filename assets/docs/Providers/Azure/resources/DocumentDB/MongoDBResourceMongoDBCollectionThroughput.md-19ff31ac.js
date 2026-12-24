// docs/Providers/Azure/resources/DocumentDB/MongoDBResourceMongoDBCollectionThroughput.md
var frontmatter = {
	"id": "MongoDBResourceMongoDBCollectionThroughput",
	"title": "MongoDBResourceMongoDBCollectionThroughput"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBMongoDBCollectionThroughputUpdate",
			"id": "cosmos-db-mongo-db-collection-throughput-update",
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
var contentHtml = `<h1 id="mongo-db-resource-mongo-db-collection-throughput">MongoDBResourceMongoDBCollectionThroughput</h1>
<p>Provides a <strong>MongoDBResourceMongoDBCollectionThroughput</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-mongo-db-collection-throughput-update">CosmosDBMongoDBCollectionThroughputUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MongoDBResourceMongoDBCollectionThroughput&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myMongoDBResourceMongoDBCollectionThroughput&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: {},
      properties: { resource: { throughput: 400 } },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      database: &quot;myMongoDBResourceMongoDBDatabase&quot;,
      collection: &quot;myMongoDBResourceMongoDBCollection&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MongoDBResourceMongoDBCollectionThroughput"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMongoDBResourceMongoDBCollectionThroughput"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">resource</span>: { <span class="hljs-attr">throughput</span>: <span class="hljs-number">400</span> } },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">database</span>: <span class="hljs-string">"myMongoDBResourceMongoDBDatabase"</span>,
      <span class="hljs-attr">collection</span>: <span class="hljs-string">"myMongoDBResourceMongoDBCollection"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/MongoDBResourceMongoDBDatabase.md">MongoDBResourceMongoDBDatabase</a></li>
<li><a href="../DocumentDB/MongoDBResourceMongoDBCollection.md">MongoDBResourceMongoDBCollection</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to update Cosmos DB resource throughput.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to update Azure Cosmos DB resource throughput.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a resource throughput',
          type: 'object',
          properties: {
            throughput: {
              type: 'integer',
              description: 'Value of the Cosmos DB resource throughput. Either throughput is required or autoscaleSettings is required, but not both.'
            },
            autoscaleSettings: {
              description: 'Cosmos DB resource for autoscale settings. Either throughput is required or autoscaleSettings is required, but not both.',
              type: 'object',
              properties: {
                maxThroughput: {
                  type: 'integer',
                  description: 'Represents maximum throughput container can scale up to.'
                },
                autoUpgradePolicy: {
                  description: 'Cosmos DB resource auto-upgrade policy',
                  type: 'object',
                  properties: {
                    throughputPolicy: {
                      description: 'Represents throughput policy which service must adhere to for auto-upgrade',
                      type: 'object',
                      properties: {
                        isEnabled: {
                          type: 'boolean',
                          description: 'Determines whether the ThroughputPolicy is active or not'
                        },
                        incrementPercent: {
                          type: 'integer',
                          description: 'Represents the percentage by which throughput can increase every time throughput policy kicks in.'
                        }
                      }
                    }
                  }
                },
                targetMaxThroughput: {
                  type: 'integer',
                  description: 'Represents target maximum throughput container can scale up to once offer is no longer in pending state.',
                  readOnly: true
                }
              },
              required: [ 'maxThroughput' ]
            },
            minimumThroughput: {
              type: 'string',
              description: 'The minimum throughput of the resource',
              readOnly: true
            },
            offerReplacePending: {
              type: 'string',
              description: 'The throughput replace is pending',
              readOnly: true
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
  description: 'Parameters to update Cosmos DB resource throughput.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to update Azure Cosmos DB resource throughput.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a resource throughput',
          type: 'object',
          properties: {
            throughput: {
              type: 'integer',
              description: 'Value of the Cosmos DB resource throughput. Either throughput is required or autoscaleSettings is required, but not both.'
            },
            autoscaleSettings: {
              description: 'Cosmos DB resource for autoscale settings. Either throughput is required or autoscaleSettings is required, but not both.',
              type: 'object',
              properties: {
                maxThroughput: {
                  type: 'integer',
                  description: 'Represents maximum throughput container can scale up to.'
                },
                autoUpgradePolicy: {
                  description: 'Cosmos DB resource auto-upgrade policy',
                  type: 'object',
                  properties: {
                    throughputPolicy: {
                      description: 'Represents throughput policy which service must adhere to for auto-upgrade',
                      type: 'object',
                      properties: {
                        isEnabled: {
                          type: 'boolean',
                          description: 'Determines whether the ThroughputPolicy is active or not'
                        },
                        incrementPercent: {
                          type: 'integer',
                          description: 'Represents the percentage by which throughput can increase every time throughput policy kicks in.'
                        }
                      }
                    }
                  }
                },
                targetMaxThroughput: {
                  type: 'integer',
                  description: 'Represents target maximum throughput container can scale up to once offer is no longer in pending state.',
                  readOnly: true
                }
              },
              required: [ 'maxThroughput' ]
            },
            minimumThroughput: {
              type: 'string',
              description: 'The minimum throughput of the resource',
              readOnly: true
            },
            offerReplacePending: {
              type: 'string',
              description: 'The throughput replace is pending',
              readOnly: true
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

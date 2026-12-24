// docs/Providers/Azure/resources/DocumentDB/CassandraResourceCassandraTable.md
var frontmatter = {
	"id": "CassandraResourceCassandraTable",
	"title": "CassandraResourceCassandraTable"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBCassandraTableCreateUpdate",
			"id": "cosmos-db-cassandra-table-create-update",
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
var contentHtml = `<h1 id="cassandra-resource-cassandra-table">CassandraResourceCassandraTable</h1>
<p>Provides a <strong>CassandraResourceCassandraTable</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-cassandra-table-create-update">CosmosDBCassandraTableCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CassandraResourceCassandraTable&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myCassandraResourceCassandraTable&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: {},
      properties: {
        resource: {
          id: &quot;tableName&quot;,
          defaultTtl: 100,
          schema: {
            columns: [{ name: &quot;columnA&quot;, type: &quot;Ascii&quot; }],
            partitionKeys: [{ name: &quot;columnA&quot; }],
            clusterKeys: [{ name: &quot;columnA&quot;, orderBy: &quot;Asc&quot; }],
          },
        },
        options: {},
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      keyspace: &quot;myCassandraResourceCassandraKeyspace&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CassandraResourceCassandraTable"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCassandraResourceCassandraTable"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"tableName"</span>,
          <span class="hljs-attr">defaultTtl</span>: <span class="hljs-number">100</span>,
          <span class="hljs-attr">schema</span>: {
            <span class="hljs-attr">columns</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"columnA"</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">"Ascii"</span> }],
            <span class="hljs-attr">partitionKeys</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"columnA"</span> }],
            <span class="hljs-attr">clusterKeys</span>: [{ <span class="hljs-attr">name</span>: <span class="hljs-string">"columnA"</span>, <span class="hljs-attr">orderBy</span>: <span class="hljs-string">"Asc"</span> }],
          },
        },
        <span class="hljs-attr">options</span>: {},
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">keyspace</span>: <span class="hljs-string">"myCassandraResourceCassandraKeyspace"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/CassandraResourceCassandraKeyspace.md">CassandraResourceCassandraKeyspace</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to create and update Cosmos DB Cassandra table.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB Cassandra table.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a Cassandra table',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB Cassandra table'
            },
            defaultTtl: {
              type: 'integer',
              description: 'Time to live of the Cosmos DB Cassandra table'
            },
            schema: {
              description: 'Schema of the Cosmos DB Cassandra table',
              type: 'object',
              properties: {
                columns: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table column',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table column'
                      },
                      type: {
                        type: 'string',
                        description: 'Type of the Cosmos DB Cassandra table column'
                      }
                    }
                  },
                  description: 'List of Cassandra table columns.'
                },
                partitionKeys: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table partition key',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table partition key'
                      }
                    }
                  },
                  description: 'List of partition key.'
                },
                clusterKeys: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table cluster key',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table cluster key'
                      },
                      orderBy: {
                        type: 'string',
                        description: 'Order of the Cosmos DB Cassandra table cluster key, only support &quot;Asc&quot; and &quot;Desc&quot;'
                      }
                    }
                  },
                  description: 'List of cluster key.'
                }
              }
            },
            analyticalStorageTtl: { type: 'integer', description: 'Analytical TTL.' }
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
  description: 'Parameters to create and update Cosmos DB Cassandra table.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB Cassandra table.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a Cassandra table',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB Cassandra table'
            },
            defaultTtl: {
              type: 'integer',
              description: 'Time to live of the Cosmos DB Cassandra table'
            },
            schema: {
              description: 'Schema of the Cosmos DB Cassandra table',
              type: 'object',
              properties: {
                columns: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table column',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table column'
                      },
                      type: {
                        type: 'string',
                        description: 'Type of the Cosmos DB Cassandra table column'
                      }
                    }
                  },
                  description: 'List of Cassandra table columns.'
                },
                partitionKeys: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table partition key',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table partition key'
                      }
                    }
                  },
                  description: 'List of partition key.'
                },
                clusterKeys: {
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'Cosmos DB Cassandra table cluster key',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'Name of the Cosmos DB Cassandra table cluster key'
                      },
                      orderBy: {
                        type: 'string',
                        description: 'Order of the Cosmos DB Cassandra table cluster key, only support "Asc" and "Desc"'
                      }
                    }
                  },
                  description: 'List of cluster key.'
                }
              }
            },
            analyticalStorageTtl: { type: 'integer', description: 'Analytical TTL.' }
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

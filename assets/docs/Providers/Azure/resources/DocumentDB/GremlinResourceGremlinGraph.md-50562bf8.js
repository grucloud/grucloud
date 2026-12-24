// docs/Providers/Azure/resources/DocumentDB/GremlinResourceGremlinGraph.md
var frontmatter = {
	"id": "GremlinResourceGremlinGraph",
	"title": "GremlinResourceGremlinGraph"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBGremlinGraphCreateUpdate",
			"id": "cosmos-db-gremlin-graph-create-update",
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
var contentHtml = `<h1 id="gremlin-resource-gremlin-graph">GremlinResourceGremlinGraph</h1>
<p>Provides a <strong>GremlinResourceGremlinGraph</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-gremlin-graph-create-update">CosmosDBGremlinGraphCreateUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GremlinResourceGremlinGraph&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myGremlinResourceGremlinGraph&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      tags: {},
      properties: {
        resource: {
          id: &quot;graphName&quot;,
          indexingPolicy: {
            indexingMode: &quot;consistent&quot;,
            automatic: true,
            includedPaths: [
              {
                path: &quot;/*&quot;,
                indexes: [
                  { kind: &quot;Range&quot;, dataType: &quot;String&quot;, precision: -1 },
                  { kind: &quot;Range&quot;, dataType: &quot;Number&quot;, precision: -1 },
                ],
              },
            ],
            excludedPaths: [],
          },
          partitionKey: { paths: [&quot;/AccountNumber&quot;], kind: &quot;Hash&quot; },
          defaultTtl: 100,
          uniqueKeyPolicy: { uniqueKeys: [{ paths: [&quot;/testPath&quot;] }] },
          conflictResolutionPolicy: {
            mode: &quot;LastWriterWins&quot;,
            conflictResolutionPath: &quot;/path&quot;,
          },
        },
        options: {},
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      database: &quot;myGremlinResourceGremlinDatabase&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GremlinResourceGremlinGraph"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGremlinResourceGremlinGraph"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"graphName"</span>,
          <span class="hljs-attr">indexingPolicy</span>: {
            <span class="hljs-attr">indexingMode</span>: <span class="hljs-string">"consistent"</span>,
            <span class="hljs-attr">automatic</span>: <span class="hljs-literal">true</span>,
            <span class="hljs-attr">includedPaths</span>: [
              {
                <span class="hljs-attr">path</span>: <span class="hljs-string">"/*"</span>,
                <span class="hljs-attr">indexes</span>: [
                  { <span class="hljs-attr">kind</span>: <span class="hljs-string">"Range"</span>, <span class="hljs-attr">dataType</span>: <span class="hljs-string">"String"</span>, <span class="hljs-attr">precision</span>: -<span class="hljs-number">1</span> },
                  { <span class="hljs-attr">kind</span>: <span class="hljs-string">"Range"</span>, <span class="hljs-attr">dataType</span>: <span class="hljs-string">"Number"</span>, <span class="hljs-attr">precision</span>: -<span class="hljs-number">1</span> },
                ],
              },
            ],
            <span class="hljs-attr">excludedPaths</span>: [],
          },
          <span class="hljs-attr">partitionKey</span>: { <span class="hljs-attr">paths</span>: [<span class="hljs-string">"/AccountNumber"</span>], <span class="hljs-attr">kind</span>: <span class="hljs-string">"Hash"</span> },
          <span class="hljs-attr">defaultTtl</span>: <span class="hljs-number">100</span>,
          <span class="hljs-attr">uniqueKeyPolicy</span>: { <span class="hljs-attr">uniqueKeys</span>: [{ <span class="hljs-attr">paths</span>: [<span class="hljs-string">"/testPath"</span>] }] },
          <span class="hljs-attr">conflictResolutionPolicy</span>: {
            <span class="hljs-attr">mode</span>: <span class="hljs-string">"LastWriterWins"</span>,
            <span class="hljs-attr">conflictResolutionPath</span>: <span class="hljs-string">"/path"</span>,
          },
        },
        <span class="hljs-attr">options</span>: {},
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">database</span>: <span class="hljs-string">"myGremlinResourceGremlinDatabase"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/GremlinResourceGremlinDatabase.md">GremlinResourceGremlinDatabase</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters to create and update Cosmos DB Gremlin graph.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB Gremlin graph.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a Gremlin graph',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB Gremlin graph'
            },
            indexingPolicy: {
              description: 'The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the graph',
              type: 'object',
              properties: {
                automatic: {
                  type: 'boolean',
                  description: 'Indicates if the indexing policy is automatic'
                },
                indexingMode: {
                  description: 'Indicates the indexing mode.',
                  type: 'string',
                  default: 'consistent',
                  enum: [ 'consistent', 'lazy', 'none' ],
                  'x-ms-enum': { name: 'IndexingMode', modelAsString: true }
                },
                includedPaths: {
                  description: 'List of paths to include in the indexing',
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'The paths that are included in indexing',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      },
                      indexes: {
                        description: 'List of indexes for this path',
                        type: 'array',
                        items: {
                          type: 'object',
                          description: 'The indexes for the path.',
                          properties: {
                            dataType: {
                              description: 'The datatype for which the indexing behavior is applied to.',
                              type: 'string',
                              default: 'String',
                              enum: [
                                'String',
                                'Number',
                                'Point',
                                'Polygon',
                                'LineString',
                                'MultiPolygon'
                              ],
                              'x-ms-enum': { name: 'DataType', modelAsString: true }
                            },
                            precision: {
                              description: 'The precision of the index. -1 is maximum precision.',
                              type: 'integer'
                            },
                            kind: {
                              description: 'Indicates the type of index.',
                              type: 'string',
                              default: 'Hash',
                              enum: [ 'Hash', 'Range', 'Spatial' ],
                              'x-ms-enum': {
                                name: 'IndexKind',
                                modelAsString: true
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                },
                excludedPaths: {
                  description: 'List of paths to exclude from indexing',
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      }
                    }
                  }
                },
                compositeIndexes: {
                  description: 'List of composite path list',
                  type: 'array',
                  items: {
                    description: 'List of composite path',
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        path: {
                          type: 'string',
                          description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                        },
                        order: {
                          description: 'Sort order for composite paths.',
                          type: 'string',
                          enum: [ 'ascending', 'descending' ],
                          'x-ms-enum': {
                            name: 'CompositePathSortOrder',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                },
                spatialIndexes: {
                  description: 'List of spatial specifics',
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      },
                      types: {
                        description: &quot;List of path's spatial type&quot;,
                        type: 'array',
                        items: {
                          description: 'Indicates the spatial type of index.',
                          type: 'string',
                          enum: [
                            'Point',
                            'LineString',
                            'Polygon',
                            'MultiPolygon'
                          ],
                          'x-ms-enum': { name: 'SpatialType', modelAsString: true }
                        }
                      }
                    }
                  }
                }
              }
            },
            partitionKey: {
              description: 'The configuration of the partition key to be used for partitioning data into multiple partitions',
              type: 'object',
              properties: {
                paths: {
                  description: 'List of paths using which data within the container can be partitioned',
                  type: 'array',
                  items: {
                    type: 'string',
                    description: 'A path. These typically start with root (/path)'
                  }
                },
                kind: {
                  description: 'Indicates the kind of algorithm used for partitioning. For MultiHash, multiple partition keys (upto three maximum) are supported for container create',
                  type: 'string',
                  default: 'Hash',
                  enum: [ 'Hash', 'Range', 'MultiHash' ],
                  'x-ms-enum': { name: 'PartitionKind', modelAsString: true }
                },
                version: {
                  description: 'Indicates the version of the partition key definition',
                  type: 'integer',
                  minimum: 1,
                  maximum: 2,
                  format: 'int32'
                },
                systemKey: {
                  description: 'Indicates if the container is using a system generated partition key',
                  type: 'boolean',
                  readOnly: true
                }
              }
            },
            defaultTtl: { type: 'integer', description: 'Default time to live' },
            uniqueKeyPolicy: {
              description: 'The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.',
              type: 'object',
              properties: {
                uniqueKeys: {
                  description: 'List of unique keys on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.',
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'The unique key on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.',
                    properties: {
                      paths: {
                        description: 'List of paths must be unique for each document in the Azure Cosmos DB service',
                        type: 'array',
                        items: {
                          type: 'string',
                          description: 'A path. These typically start with root (/path)'
                        }
                      }
                    }
                  }
                }
              }
            },
            conflictResolutionPolicy: {
              description: 'The conflict resolution policy for the graph.',
              type: 'object',
              properties: {
                mode: {
                  description: 'Indicates the conflict resolution mode.',
                  type: 'string',
                  default: 'LastWriterWins',
                  enum: [ 'LastWriterWins', 'Custom' ],
                  'x-ms-enum': {
                    name: 'ConflictResolutionMode',
                    modelAsString: true
                  }
                },
                conflictResolutionPath: {
                  type: 'string',
                  description: 'The conflict resolution path in the case of LastWriterWins mode.'
                },
                conflictResolutionProcedure: {
                  type: 'string',
                  description: 'The procedure to resolve conflicts in the case of custom mode.'
                }
              }
            },
            analyticalStorageTtl: {
              type: 'integer',
              format: 'int64',
              description: 'Analytical TTL.'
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
  description: 'Parameters to create and update Cosmos DB Gremlin graph.',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties to create and update Azure Cosmos DB Gremlin graph.',
      type: 'object',
      properties: {
        resource: {
          description: 'The standard JSON format of a Gremlin graph',
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'Name of the Cosmos DB Gremlin graph'
            },
            indexingPolicy: {
              description: 'The configuration of the indexing policy. By default, the indexing is automatic for all document paths within the graph',
              type: 'object',
              properties: {
                automatic: {
                  type: 'boolean',
                  description: 'Indicates if the indexing policy is automatic'
                },
                indexingMode: {
                  description: 'Indicates the indexing mode.',
                  type: 'string',
                  default: 'consistent',
                  enum: [ 'consistent', 'lazy', 'none' ],
                  'x-ms-enum': { name: 'IndexingMode', modelAsString: true }
                },
                includedPaths: {
                  description: 'List of paths to include in the indexing',
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'The paths that are included in indexing',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      },
                      indexes: {
                        description: 'List of indexes for this path',
                        type: 'array',
                        items: {
                          type: 'object',
                          description: 'The indexes for the path.',
                          properties: {
                            dataType: {
                              description: 'The datatype for which the indexing behavior is applied to.',
                              type: 'string',
                              default: 'String',
                              enum: [
                                'String',
                                'Number',
                                'Point',
                                'Polygon',
                                'LineString',
                                'MultiPolygon'
                              ],
                              'x-ms-enum': { name: 'DataType', modelAsString: true }
                            },
                            precision: {
                              description: 'The precision of the index. -1 is maximum precision.',
                              type: 'integer'
                            },
                            kind: {
                              description: 'Indicates the type of index.',
                              type: 'string',
                              default: 'Hash',
                              enum: [ 'Hash', 'Range', 'Spatial' ],
                              'x-ms-enum': {
                                name: 'IndexKind',
                                modelAsString: true
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                },
                excludedPaths: {
                  description: 'List of paths to exclude from indexing',
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      }
                    }
                  }
                },
                compositeIndexes: {
                  description: 'List of composite path list',
                  type: 'array',
                  items: {
                    description: 'List of composite path',
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        path: {
                          type: 'string',
                          description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                        },
                        order: {
                          description: 'Sort order for composite paths.',
                          type: 'string',
                          enum: [ 'ascending', 'descending' ],
                          'x-ms-enum': {
                            name: 'CompositePathSortOrder',
                            modelAsString: true
                          }
                        }
                      }
                    }
                  }
                },
                spatialIndexes: {
                  description: 'List of spatial specifics',
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      path: {
                        type: 'string',
                        description: 'The path for which the indexing behavior applies to. Index paths typically start with root and end with wildcard (/path/*)'
                      },
                      types: {
                        description: "List of path's spatial type",
                        type: 'array',
                        items: {
                          description: 'Indicates the spatial type of index.',
                          type: 'string',
                          enum: [
                            'Point',
                            'LineString',
                            'Polygon',
                            'MultiPolygon'
                          ],
                          'x-ms-enum': { name: 'SpatialType', modelAsString: true }
                        }
                      }
                    }
                  }
                }
              }
            },
            partitionKey: {
              description: 'The configuration of the partition key to be used for partitioning data into multiple partitions',
              type: 'object',
              properties: {
                paths: {
                  description: 'List of paths using which data within the container can be partitioned',
                  type: 'array',
                  items: {
                    type: 'string',
                    description: 'A path. These typically start with root (/path)'
                  }
                },
                kind: {
                  description: 'Indicates the kind of algorithm used for partitioning. For MultiHash, multiple partition keys (upto three maximum) are supported for container create',
                  type: 'string',
                  default: 'Hash',
                  enum: [ 'Hash', 'Range', 'MultiHash' ],
                  'x-ms-enum': { name: 'PartitionKind', modelAsString: true }
                },
                version: {
                  description: 'Indicates the version of the partition key definition',
                  type: 'integer',
                  minimum: 1,
                  maximum: 2,
                  format: 'int32'
                },
                systemKey: {
                  description: 'Indicates if the container is using a system generated partition key',
                  type: 'boolean',
                  readOnly: true
                }
              }
            },
            defaultTtl: { type: 'integer', description: 'Default time to live' },
            uniqueKeyPolicy: {
              description: 'The unique key policy configuration for specifying uniqueness constraints on documents in the collection in the Azure Cosmos DB service.',
              type: 'object',
              properties: {
                uniqueKeys: {
                  description: 'List of unique keys on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.',
                  type: 'array',
                  items: {
                    type: 'object',
                    description: 'The unique key on that enforces uniqueness constraint on documents in the collection in the Azure Cosmos DB service.',
                    properties: {
                      paths: {
                        description: 'List of paths must be unique for each document in the Azure Cosmos DB service',
                        type: 'array',
                        items: {
                          type: 'string',
                          description: 'A path. These typically start with root (/path)'
                        }
                      }
                    }
                  }
                }
              }
            },
            conflictResolutionPolicy: {
              description: 'The conflict resolution policy for the graph.',
              type: 'object',
              properties: {
                mode: {
                  description: 'Indicates the conflict resolution mode.',
                  type: 'string',
                  default: 'LastWriterWins',
                  enum: [ 'LastWriterWins', 'Custom' ],
                  'x-ms-enum': {
                    name: 'ConflictResolutionMode',
                    modelAsString: true
                  }
                },
                conflictResolutionPath: {
                  type: 'string',
                  description: 'The conflict resolution path in the case of LastWriterWins mode.'
                },
                conflictResolutionProcedure: {
                  type: 'string',
                  description: 'The procedure to resolve conflicts in the case of custom mode.'
                }
              }
            },
            analyticalStorageTtl: {
              type: 'integer',
              format: 'int64',
              description: 'Analytical TTL.'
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

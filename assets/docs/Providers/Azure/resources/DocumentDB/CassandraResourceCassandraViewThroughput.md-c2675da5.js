// docs/Providers/Azure/resources/DocumentDB/CassandraResourceCassandraViewThroughput.md
var frontmatter = {
	"id": "CassandraResourceCassandraViewThroughput",
	"title": "CassandraResourceCassandraViewThroughput"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBCassandraViewThroughputUpdate",
			"id": "cosmos-db-cassandra-view-throughput-update",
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
var contentHtml = `<h1 id="cassandra-resource-cassandra-view-throughput">CassandraResourceCassandraViewThroughput</h1>
<p>Provides a <strong>CassandraResourceCassandraViewThroughput</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-cassandra-view-throughput-update">CosmosDBCassandraViewThroughputUpdate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CassandraResourceCassandraViewThroughput&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myCassandraResourceCassandraViewThroughput&quot;,
    properties: () => ({
      tags: {},
      properties: { resource: { throughput: 400 } },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
      keyspace: &quot;myCassandraResourceCassandraKeyspace&quot;,
      view: &quot;myCassandraResourceCassandraView&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CassandraResourceCassandraViewThroughput"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCassandraResourceCassandraViewThroughput"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">tags</span>: {},
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">resource</span>: { <span class="hljs-attr">throughput</span>: <span class="hljs-number">400</span> } },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
      <span class="hljs-attr">keyspace</span>: <span class="hljs-string">"myCassandraResourceCassandraKeyspace"</span>,
      <span class="hljs-attr">view</span>: <span class="hljs-string">"myCassandraResourceCassandraView"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
<li><a href="../DocumentDB/CassandraResourceCassandraKeyspace.md">CassandraResourceCassandraKeyspace</a></li>
<li><a href="../DocumentDB/CassandraResourceCassandraView.md">CassandraResourceCassandraView</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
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
        },
        identity: {
          properties: {
            principalId: {
              readOnly: true,
              type: 'string',
              description: 'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'
            },
            tenantId: {
              readOnly: true,
              type: 'string',
              description: 'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'
            },
            type: {
              type: 'string',
              description: &quot;The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.&quot;,
              enum: [
                'SystemAssigned',
                'UserAssigned',
                'SystemAssigned,UserAssigned',
                'None'
              ],
              'x-ms-enum': { name: 'ResourceIdentityType', modelAsString: false }
            },
            userAssignedIdentities: {
              type: 'object',
              additionalProperties: {
                type: 'object',
                properties: {
                  principalId: {
                    readOnly: true,
                    type: 'string',
                    description: 'The principal id of user assigned identity.'
                  },
                  clientId: {
                    readOnly: true,
                    type: 'string',
                    description: 'The client id of user assigned identity.'
                  }
                }
              },
              description: &quot;The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;
            }
          },
          description: 'Identity for the resource.'
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  required: [ 'properties' ]
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Parameters to update Cosmos DB resource throughput.'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties to update Azure Cosmos DB resource throughput.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">resource</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The standard JSON format of a resource throughput'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">throughput</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Value of the Cosmos DB resource throughput. Either throughput is required or autoscaleSettings is required, but not both.'</span>
            },
            <span class="hljs-attr">autoscaleSettings</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Cosmos DB resource for autoscale settings. Either throughput is required or autoscaleSettings is required, but not both.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">maxThroughput</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents maximum throughput container can scale up to.'</span>
                },
                <span class="hljs-attr">autoUpgradePolicy</span>: {
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Cosmos DB resource auto-upgrade policy'</span>,
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                  <span class="hljs-attr">properties</span>: {
                    <span class="hljs-attr">throughputPolicy</span>: {
                      <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents throughput policy which service must adhere to for auto-upgrade'</span>,
                      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                      <span class="hljs-attr">properties</span>: {
                        <span class="hljs-attr">isEnabled</span>: {
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span>,
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'Determines whether the ThroughputPolicy is active or not'</span>
                        },
                        <span class="hljs-attr">incrementPercent</span>: {
                          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
                          <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents the percentage by which throughput can increase every time throughput policy kicks in.'</span>
                        }
                      }
                    }
                  }
                },
                <span class="hljs-attr">targetMaxThroughput</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents target maximum throughput container can scale up to once offer is no longer in pending state.'</span>,
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
                }
              },
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'maxThroughput'</span> ]
            },
            <span class="hljs-attr">minimumThroughput</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The minimum throughput of the resource'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            },
            <span class="hljs-attr">offerReplacePending</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The throughput replace is pending'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            }
          }
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'resource'</span> ]
    }
  },
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The core properties of ARM resources.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique resource identifier of the ARM resource.'</span>
        },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the ARM resource.'</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of Azure resource.'</span>
        },
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The location of the resource group to which the resource belongs.'</span>
        },
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Tags are a list of key-value pairs that describe the resource. These tags can be used in viewing and grouping this resource (across resource groups). A maximum of 15 tags can be provided for a resource. Each tag must have a key no greater than 128 characters and value no greater than 256 characters. For example, the default experience for a template type is set with "defaultExperience": "Cassandra". Current "defaultExperience" values also include "Table", "Graph", "DocumentDB", and "MongoDB".'</span>
        },
        <span class="hljs-attr">identity</span>: {
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">principalId</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The principal id of the system assigned identity. This property will only be provided for a system assigned identity.'</span>
            },
            <span class="hljs-attr">tenantId</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.'</span>
            },
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">"The type of identity used for the resource. The type 'SystemAssigned,UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service."</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'SystemAssigned'</span>,
                <span class="hljs-string">'UserAssigned'</span>,
                <span class="hljs-string">'SystemAssigned,UserAssigned'</span>,
                <span class="hljs-string">'None'</span>
              ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ResourceIdentityType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">false</span> }
            },
            <span class="hljs-attr">userAssignedIdentities</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">additionalProperties</span>: {
                <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
                <span class="hljs-attr">properties</span>: {
                  <span class="hljs-attr">principalId</span>: {
                    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The principal id of user assigned identity.'</span>
                  },
                  <span class="hljs-attr">clientId</span>: {
                    <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                    <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                    <span class="hljs-attr">description</span>: <span class="hljs-string">'The client id of user assigned identity.'</span>
                  }
                }
              },
              <span class="hljs-attr">description</span>: <span class="hljs-string">"The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'."</span>
            }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Identity for the resource.'</span>
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ],
  <span class="hljs-attr">required</span>: [ <span class="hljs-string">'properties'</span> ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/preview/2022-05-15-preview/cosmos-db.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/DocumentDB/DataTransferJob.md
var frontmatter = {
	"id": "DataTransferJob",
	"title": "DataTransferJob"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "CosmosDBDataTransferJobCreate",
			"id": "cosmos-db-data-transfer-job-create",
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
var contentHtml = `<h1 id="data-transfer-job">DataTransferJob</h1>
<p>Provides a <strong>DataTransferJob</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="cosmos-db-data-transfer-job-create">CosmosDBDataTransferJobCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DataTransferJob&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myDataTransferJob&quot;,
    properties: () => ({
      properties: {
        source: {
          component: &quot;CosmosDBCassandra&quot;,
          keyspaceName: &quot;keyspace&quot;,
          tableName: &quot;table&quot;,
        },
        destination: {
          component: &quot;AzureBlobStorage&quot;,
          containerName: &quot;blob_container&quot;,
          endpointUrl: &quot;https://blob.windows.net&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myDatabaseAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DataTransferJob"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDataTransferJob"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">source</span>: {
          <span class="hljs-attr">component</span>: <span class="hljs-string">"CosmosDBCassandra"</span>,
          <span class="hljs-attr">keyspaceName</span>: <span class="hljs-string">"keyspace"</span>,
          <span class="hljs-attr">tableName</span>: <span class="hljs-string">"table"</span>,
        },
        <span class="hljs-attr">destination</span>: {
          <span class="hljs-attr">component</span>: <span class="hljs-string">"AzureBlobStorage"</span>,
          <span class="hljs-attr">containerName</span>: <span class="hljs-string">"blob_container"</span>,
          <span class="hljs-attr">endpointUrl</span>: <span class="hljs-string">"https://blob.windows.net"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DocumentDB/DatabaseAccount.md">DatabaseAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  description: 'Parameters to create Data Transfer Job',
  type: 'object',
  properties: {
    properties: {
      description: 'Data Transfer Create Job Properties',
      type: 'object',
      properties: {
        jobName: { readOnly: true, type: 'string', description: 'Job Name' },
        source: {
          description: 'Source DataStore details',
          type: 'object',
          properties: {
            component: {
              type: 'string',
              enum: [
                'CosmosDBCassandra',
                'CosmosDBSql',
                'AzureBlobStorage'
              ],
              'x-ms-enum': { name: 'DataTransferComponent', modelAsString: true },
              default: 'CosmosDBCassandra'
            }
          },
          discriminator: 'component',
          required: [ 'component' ]
        },
        destination: {
          description: 'Destination DataStore details',
          type: 'object',
          properties: {
            component: {
              type: 'string',
              enum: [
                'CosmosDBCassandra',
                'CosmosDBSql',
                'AzureBlobStorage'
              ],
              'x-ms-enum': { name: 'DataTransferComponent', modelAsString: true },
              default: 'CosmosDBCassandra'
            }
          },
          discriminator: 'component',
          required: [ 'component' ]
        },
        status: { readOnly: true, type: 'string', description: 'Job Status' },
        processedCount: {
          readOnly: true,
          type: 'integer',
          description: 'Processed Count.',
          format: 'int64'
        },
        totalCount: {
          readOnly: true,
          type: 'integer',
          description: 'Total Count.',
          format: 'int64'
        },
        lastUpdatedUtcTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Last Updated Time (ISO-8601 format).'
        },
        workerCount: {
          description: 'Worker count',
          type: 'integer',
          minimum: 0,
          format: 'int32'
        },
        error: {
          readOnly: true,
          description: 'Error response for Faulted job',
          properties: {
            code: { description: 'Error code.', type: 'string' },
            message: {
              description: 'Error message indicating why the operation failed.',
              type: 'string'
            }
          }
        }
      },
      required: [ 'source', 'destination' ]
    }
  },
  required: [ 'properties' ],
  allOf: [
    {
      type: 'object',
      description: 'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags',
      properties: {
        id: {
          readOnly: true,
          type: 'string',
          description: 'The unique resource identifier of the database account.'
        },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the database account.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'The type of Azure resource.'
        }
      },
      'x-ms-azure-resource': true
    }
  ]
}
" style="position: relative;">{
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Parameters to create Data Transfer Job'</span>,
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Data Transfer Create Job Properties'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">jobName</span>: { <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">description</span>: <span class="hljs-string">'Job Name'</span> },
        <span class="hljs-attr">source</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Source DataStore details'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">component</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'CosmosDBCassandra'</span>,
                <span class="hljs-string">'CosmosDBSql'</span>,
                <span class="hljs-string">'AzureBlobStorage'</span>
              ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DataTransferComponent'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
              <span class="hljs-attr">default</span>: <span class="hljs-string">'CosmosDBCassandra'</span>
            }
          },
          <span class="hljs-attr">discriminator</span>: <span class="hljs-string">'component'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'component'</span> ]
        },
        <span class="hljs-attr">destination</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Destination DataStore details'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">component</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'CosmosDBCassandra'</span>,
                <span class="hljs-string">'CosmosDBSql'</span>,
                <span class="hljs-string">'AzureBlobStorage'</span>
              ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'DataTransferComponent'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
              <span class="hljs-attr">default</span>: <span class="hljs-string">'CosmosDBCassandra'</span>
            }
          },
          <span class="hljs-attr">discriminator</span>: <span class="hljs-string">'component'</span>,
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'component'</span> ]
        },
        <span class="hljs-attr">status</span>: { <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">description</span>: <span class="hljs-string">'Job Status'</span> },
        <span class="hljs-attr">processedCount</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Processed Count.'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int64'</span>
        },
        <span class="hljs-attr">totalCount</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Total Count.'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int64'</span>
        },
        <span class="hljs-attr">lastUpdatedUtcTime</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Last Updated Time (ISO-8601 format).'</span>
        },
        <span class="hljs-attr">workerCount</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Worker count'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
          <span class="hljs-attr">minimum</span>: <span class="hljs-number">0</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>
        },
        <span class="hljs-attr">error</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Error response for Faulted job'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">code</span>: { <span class="hljs-attr">description</span>: <span class="hljs-string">'Error code.'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">message</span>: {
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Error message indicating why the operation failed.'</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>
            }
          }
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'source'</span>, <span class="hljs-string">'destination'</span> ]
    }
  },
  <span class="hljs-attr">required</span>: [ <span class="hljs-string">'properties'</span> ],
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The resource model definition for a ARM proxy resource. It will have everything other than required location and tags'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">id</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The unique resource identifier of the database account.'</span>
        },
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the database account.'</span>
        },
        <span class="hljs-attr">type</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of Azure resource.'</span>
        }
      },
      <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
    }
  ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15-preview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/preview/2022-05-15-preview/dataTransferService.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

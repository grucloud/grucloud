// docs/Providers/Azure/resources/DocumentDB/Service.md
var frontmatter = {
	"id": "Service",
	"title": "Service"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "DataTransferServiceCreate",
				"id": "data-transfer-service-create",
				"level": 3,
				"children": []
			},
			{
				"value": "SqlDedicatedGatewayServiceCreate",
				"id": "sql-dedicated-gateway-service-create",
				"level": 3,
				"children": []
			},
			{
				"value": "GraphAPIComputeServiceCreate",
				"id": "graph-api-compute-service-create",
				"level": 3,
				"children": []
			},
			{
				"value": "MaterializedViewsBuilderServiceCreate",
				"id": "materialized-views-builder-service-create",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="service">Service</h1>
<p>Provides a <strong>Service</strong> from the <strong>DocumentDB</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="data-transfer-service-create">DataTransferServiceCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myService&quot;,
    properties: () => ({
      properties: {
        instanceSize: &quot;Cosmos.D4s&quot;,
        instanceCount: 1,
        serviceType: &quot;DataTransfer&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">instanceSize</span>: <span class="hljs-string">"Cosmos.D4s"</span>,
        <span class="hljs-attr">instanceCount</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">serviceType</span>: <span class="hljs-string">"DataTransfer"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="sql-dedicated-gateway-service-create">SqlDedicatedGatewayServiceCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myService&quot;,
    properties: () => ({
      properties: {
        instanceSize: &quot;Cosmos.D4s&quot;,
        instanceCount: 1,
        serviceType: &quot;SqlDedicatedGateway&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">instanceSize</span>: <span class="hljs-string">"Cosmos.D4s"</span>,
        <span class="hljs-attr">instanceCount</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">serviceType</span>: <span class="hljs-string">"SqlDedicatedGateway"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="graph-api-compute-service-create">GraphAPIComputeServiceCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myService&quot;,
    properties: () => ({
      properties: {
        instanceSize: &quot;Cosmos.D4s&quot;,
        instanceCount: 1,
        serviceType: &quot;GraphAPICompute&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">instanceSize</span>: <span class="hljs-string">"Cosmos.D4s"</span>,
        <span class="hljs-attr">instanceCount</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">serviceType</span>: <span class="hljs-string">"GraphAPICompute"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myDatabaseAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="materialized-views-builder-service-create">MaterializedViewsBuilderServiceCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Service&quot;,
    group: &quot;DocumentDB&quot;,
    name: &quot;myService&quot;,
    properties: () => ({
      properties: {
        instanceSize: &quot;Cosmos.D4s&quot;,
        instanceCount: 1,
        serviceType: &quot;MaterializedViewsBuilder&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Service"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DocumentDB"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">instanceSize</span>: <span class="hljs-string">"Cosmos.D4s"</span>,
        <span class="hljs-attr">instanceCount</span>: <span class="hljs-number">1</span>,
        <span class="hljs-attr">serviceType</span>: <span class="hljs-string">"MaterializedViewsBuilder"</span>,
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
<pre><code class="language-json hljs" data-code="{
  description: 'Parameters for Create or Update Request for ServiceResource',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties in ServiceResourceCreateUpdateParameters.',
      type: 'object',
      properties: {
        instanceSize: {
          type: 'string',
          enum: [ 'Cosmos.D4s', 'Cosmos.D8s', 'Cosmos.D16s' ],
          description: 'Instance type for the service.',
          'x-ms-enum': { modelAsString: true, name: 'ServiceSize' }
        },
        instanceCount: {
          description: 'Instance count for the service.',
          type: 'integer',
          minimum: 0,
          format: 'int32'
        },
        serviceType: {
          type: 'string',
          enum: [
            'SqlDedicatedGateway',
            'DataTransfer',
            'GraphAPICompute',
            'MaterializedViewsBuilder'
          ],
          description: 'ServiceType for the service.',
          'x-ms-enum': { modelAsString: true, name: 'ServiceType' }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Parameters for Create or Update Request for ServiceResource',
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties in ServiceResourceCreateUpdateParameters.',
      type: 'object',
      properties: {
        instanceSize: {
          type: 'string',
          enum: [ 'Cosmos.D4s', 'Cosmos.D8s', 'Cosmos.D16s' ],
          description: 'Instance type for the service.',
          'x-ms-enum': { modelAsString: true, name: 'ServiceSize' }
        },
        instanceCount: {
          description: 'Instance count for the service.',
          type: 'integer',
          minimum: 0,
          format: 'int32'
        },
        serviceType: {
          type: 'string',
          enum: [
            'SqlDedicatedGateway',
            'DataTransfer',
            'GraphAPICompute',
            'MaterializedViewsBuilder'
          ],
          description: 'ServiceType for the service.',
          'x-ms-enum': { modelAsString: true, name: 'ServiceType' }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-15</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/cosmos-db/resource-manager/Microsoft.DocumentDB/stable/2022-05-15/services.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Storage/TableService.md
var frontmatter = {
	"id": "TableService",
	"title": "TableService"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "TableServicesPut",
			"id": "table-services-put",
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
var contentHtml = `<h1 id="table-service">TableService</h1>
<p>Provides a <strong>TableService</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="table-services-put">TableServicesPut</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;TableService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myTableService&quot;,
    properties: () => ({
      properties: {
        cors: {
          corsRules: [
            {
              allowedOrigins: [
                &quot;http://www.contoso.com&quot;,
                &quot;http://www.fabrikam.com&quot;,
              ],
              allowedMethods: [
                &quot;GET&quot;,
                &quot;HEAD&quot;,
                &quot;POST&quot;,
                &quot;OPTIONS&quot;,
                &quot;MERGE&quot;,
                &quot;PUT&quot;,
              ],
              maxAgeInSeconds: 100,
              exposedHeaders: [&quot;x-ms-meta-*&quot;],
              allowedHeaders: [
                &quot;x-ms-meta-abc&quot;,
                &quot;x-ms-meta-data*&quot;,
                &quot;x-ms-meta-target*&quot;,
              ],
            },
            {
              allowedOrigins: [&quot;*&quot;],
              allowedMethods: [&quot;GET&quot;],
              maxAgeInSeconds: 2,
              exposedHeaders: [&quot;*&quot;],
              allowedHeaders: [&quot;*&quot;],
            },
            {
              allowedOrigins: [
                &quot;http://www.abc23.com&quot;,
                &quot;https://www.fabrikam.com/*&quot;,
              ],
              allowedMethods: [&quot;GET&quot;, &quot;PUT&quot;],
              maxAgeInSeconds: 2000,
              exposedHeaders: [
                &quot;x-ms-meta-abc&quot;,
                &quot;x-ms-meta-data*&quot;,
                &quot;x-ms-meta-target*&quot;,
              ],
              allowedHeaders: [&quot;x-ms-meta-12345675754564*&quot;],
            },
          ],
        },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"TableService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myTableService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">cors</span>: {
          <span class="hljs-attr">corsRules</span>: [
            {
              <span class="hljs-attr">allowedOrigins</span>: [
                <span class="hljs-string">"http://www.contoso.com"</span>,
                <span class="hljs-string">"http://www.fabrikam.com"</span>,
              ],
              <span class="hljs-attr">allowedMethods</span>: [
                <span class="hljs-string">"GET"</span>,
                <span class="hljs-string">"HEAD"</span>,
                <span class="hljs-string">"POST"</span>,
                <span class="hljs-string">"OPTIONS"</span>,
                <span class="hljs-string">"MERGE"</span>,
                <span class="hljs-string">"PUT"</span>,
              ],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">100</span>,
              <span class="hljs-attr">exposedHeaders</span>: [<span class="hljs-string">"x-ms-meta-*"</span>],
              <span class="hljs-attr">allowedHeaders</span>: [
                <span class="hljs-string">"x-ms-meta-abc"</span>,
                <span class="hljs-string">"x-ms-meta-data*"</span>,
                <span class="hljs-string">"x-ms-meta-target*"</span>,
              ],
            },
            {
              <span class="hljs-attr">allowedOrigins</span>: [<span class="hljs-string">"*"</span>],
              <span class="hljs-attr">allowedMethods</span>: [<span class="hljs-string">"GET"</span>],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">exposedHeaders</span>: [<span class="hljs-string">"*"</span>],
              <span class="hljs-attr">allowedHeaders</span>: [<span class="hljs-string">"*"</span>],
            },
            {
              <span class="hljs-attr">allowedOrigins</span>: [
                <span class="hljs-string">"http://www.abc23.com"</span>,
                <span class="hljs-string">"https://www.fabrikam.com/*"</span>,
              ],
              <span class="hljs-attr">allowedMethods</span>: [<span class="hljs-string">"GET"</span>, <span class="hljs-string">"PUT"</span>],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">2000</span>,
              <span class="hljs-attr">exposedHeaders</span>: [
                <span class="hljs-string">"x-ms-meta-abc"</span>,
                <span class="hljs-string">"x-ms-meta-data*"</span>,
                <span class="hljs-string">"x-ms-meta-target*"</span>,
              ],
              <span class="hljs-attr">allowedHeaders</span>: [<span class="hljs-string">"x-ms-meta-12345675754564*"</span>],
            },
          ],
        },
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
      properties: {
        cors: {
          description: 'Specifies CORS rules for the Table service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Table service.',
          properties: {
            corsRules: {
              type: 'array',
              items: {
                description: 'Specifies a CORS rule for the Blob service. ',
                properties: {
                  allowedOrigins: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or &quot;*&quot; to allow all domains'
                  },
                  allowedMethods: {
                    type: 'array',
                    items: {
                      type: 'string',
                      enum: [
                        'DELETE', 'GET',
                        'HEAD',   'MERGE',
                        'POST',   'OPTIONS',
                        'PUT',    'PATCH'
                      ],
                      'x-ms-enum': { name: 'AllowedMethods', modelAsString: true }
                    },
                    description: 'Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.'
                  },
                  maxAgeInSeconds: {
                    type: 'integer',
                    description: 'Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.'
                  },
                  exposedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of response headers to expose to CORS clients.'
                  },
                  allowedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.'
                  }
                },
                required: [
                  'allowedOrigins',
                  'allowedMethods',
                  'maxAgeInSeconds',
                  'exposedHeaders',
                  'allowedHeaders'
                ]
              },
              description: 'The List of CORS rules. You can include up to five CorsRule elements in the request. '
            }
          }
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'TableServiceProperties',
      description: 'The properties of a storage account’s Table service.'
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
  description: 'The properties of a storage account’s Table service.'
}
" style="position: relative;">{
  properties: {
    properties: {
      properties: {
        cors: {
          description: 'Specifies CORS rules for the Table service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Table service.',
          properties: {
            corsRules: {
              type: 'array',
              items: {
                description: 'Specifies a CORS rule for the Blob service. ',
                properties: {
                  allowedOrigins: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains'
                  },
                  allowedMethods: {
                    type: 'array',
                    items: {
                      type: 'string',
                      enum: [
                        'DELETE', 'GET',
                        'HEAD',   'MERGE',
                        'POST',   'OPTIONS',
                        'PUT',    'PATCH'
                      ],
                      'x-ms-enum': { name: 'AllowedMethods', modelAsString: true }
                    },
                    description: 'Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.'
                  },
                  maxAgeInSeconds: {
                    type: 'integer',
                    description: 'Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.'
                  },
                  exposedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of response headers to expose to CORS clients.'
                  },
                  allowedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.'
                  }
                },
                required: [
                  'allowedOrigins',
                  'allowedMethods',
                  'maxAgeInSeconds',
                  'exposedHeaders',
                  'allowedHeaders'
                ]
              },
              description: 'The List of CORS rules. You can include up to five CorsRule elements in the request. '
            }
          }
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'TableServiceProperties',
      description: 'The properties of a storage account’s Table service.'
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
  description: 'The properties of a storage account’s Table service.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/table.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

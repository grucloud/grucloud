// docs/Providers/Azure/resources/Web/Connection.md
var frontmatter = {
	"id": "Connection",
	"title": "Connection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Replace a connection",
			"id": "replace-a-connection",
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
var contentHtml = `<h1 id="connection">Connection</h1>
<p>Provides a <strong>Connection</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="replace-a-connection">Replace a connection</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Connection&quot;,
    group: &quot;Web&quot;,
    name: &quot;myConnection&quot;,
    properties: () => ({
      properties: {
        displayName: &quot;testManagedApi&quot;,
        parameterValues: {},
        customParameterValues: {},
        api: {
          id: &quot;/subscriptions/f34b22a3-2202-4fb1-b040-1332bd928c84/providers/Microsoft.Web/locations/centralus/managedApis/testManagedApi&quot;,
        },
      },
      id: &quot;/subscriptions/f34b22a3-2202-4fb1-b040-1332bd928c84/resourceGroups/testResourceGroup/providers/Microsoft.Web/connections/testManagedApi-1&quot;,
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      customApi: &quot;myCustomApi&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Connection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">displayName</span>: <span class="hljs-string">"testManagedApi"</span>,
        <span class="hljs-attr">parameterValues</span>: {},
        <span class="hljs-attr">customParameterValues</span>: {},
        <span class="hljs-attr">api</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/f34b22a3-2202-4fb1-b040-1332bd928c84/providers/Microsoft.Web/locations/centralus/managedApis/testManagedApi"</span>,
        },
      },
      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/f34b22a3-2202-4fb1-b040-1332bd928c84/resourceGroups/testResourceGroup/providers/Microsoft.Web/connections/testManagedApi-1"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">customApi</span>: <span class="hljs-string">"myCustomApi"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/CustomApi.md">CustomApi</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'API connection',
  type: 'object',
  additionalProperties: false,
  properties: {
    properties: {
      properties: {
        displayName: { description: 'Display name', type: 'string' },
        statuses: {
          description: 'Status of the connection',
          type: 'array',
          items: {
            description: 'Connection status',
            type: 'object',
            properties: {
              status: { description: 'The gateway status', type: 'string' },
              target: { description: 'Target of the error', type: 'string' },
              error: {
                description: 'Connection error',
                type: 'object',
                allOf: [
                  {
                    description: 'A resource',
                    type: 'object',
                    additionalProperties: false,
                    properties: {
                      id: {
                        description: 'Resource id',
                        type: 'string',
                        readOnly: true
                      },
                      name: {
                        description: 'Resource name',
                        type: 'string',
                        readOnly: true
                      },
                      type: {
                        description: 'Resource type',
                        type: 'string',
                        readOnly: true
                      },
                      location: {
                        description: 'Resource location',
                        type: 'string'
                      },
                      etag: { description: 'Resource ETag', type: 'string' },
                      tags: {
                        type: 'object',
                        description: 'Resource tags',
                        additionalProperties: { type: 'string' },
                        example: { SampleTagName: 'SampleTagValue' }
                      }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                properties: {
                  properties: {
                    properties: {
                      code: {
                        description: 'Code of the status',
                        type: 'string'
                      },
                      message: {
                        description: 'Description of the status',
                        type: 'string'
                      }
                    },
                    'x-ms-client-flatten': true
                  }
                }
              }
            }
          }
        },
        parameterValues: {
          description: 'Dictionary of parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        customParameterValues: {
          description: 'Dictionary of custom parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        nonSecretParameterValues: {
          description: 'Dictionary of nonsecret parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        createdTime: {
          format: 'date-time',
          description: 'Timestamp of the connection creation',
          type: 'string'
        },
        changedTime: {
          format: 'date-time',
          description: 'Timestamp of last connection change',
          type: 'string'
        },
        api: {
          type: 'object',
          'x-abstract': true,
          additionalProperties: false,
          properties: {
            swagger: {
              type: 'object',
              description: 'The JSON representation of the swagger'
            },
            brandColor: { type: 'string', description: 'Brand color' },
            description: {
              type: 'string',
              description: 'The custom API description'
            },
            displayName: { type: 'string', description: 'The display name' },
            iconUri: { type: 'string', description: 'The icon URI' },
            name: { type: 'string', description: 'The name of the API' }
          },
          allOf: [
            {
              type: 'object',
              'x-abstract': true,
              additionalProperties: false,
              properties: {
                id: {
                  description: 'Resource reference id',
                  type: 'string'
                },
                type: {
                  description: 'Resource reference type',
                  type: 'string'
                }
              }
            }
          ]
        },
        testLinks: {
          description: 'Links to test the API connection',
          type: 'array',
          items: {
            description: 'API connection properties',
            type: 'object',
            additionalProperties: false,
            properties: {
              requestUri: { description: 'Test link request URI', type: 'string' },
              method: { description: 'HTTP Method', type: 'string' }
            }
          }
        }
      }
    }
  },
  allOf: [
    {
      description: 'A resource',
      type: 'object',
      additionalProperties: false,
      properties: {
        id: { description: 'Resource id', type: 'string', readOnly: true },
        name: {
          description: 'Resource name',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'Resource type',
          type: 'string',
          readOnly: true
        },
        location: { description: 'Resource location', type: 'string' },
        etag: { description: 'Resource ETag', type: 'string' },
        tags: {
          type: 'object',
          description: 'Resource tags',
          additionalProperties: { type: 'string' },
          example: { SampleTagName: 'SampleTagValue' }
        }
      },
      'x-ms-azure-resource': true
    }
  ]
}
" style="position: relative;">{
  description: 'API connection',
  type: 'object',
  additionalProperties: false,
  properties: {
    properties: {
      properties: {
        displayName: { description: 'Display name', type: 'string' },
        statuses: {
          description: 'Status of the connection',
          type: 'array',
          items: {
            description: 'Connection status',
            type: 'object',
            properties: {
              status: { description: 'The gateway status', type: 'string' },
              target: { description: 'Target of the error', type: 'string' },
              error: {
                description: 'Connection error',
                type: 'object',
                allOf: [
                  {
                    description: 'A resource',
                    type: 'object',
                    additionalProperties: false,
                    properties: {
                      id: {
                        description: 'Resource id',
                        type: 'string',
                        readOnly: true
                      },
                      name: {
                        description: 'Resource name',
                        type: 'string',
                        readOnly: true
                      },
                      type: {
                        description: 'Resource type',
                        type: 'string',
                        readOnly: true
                      },
                      location: {
                        description: 'Resource location',
                        type: 'string'
                      },
                      etag: { description: 'Resource ETag', type: 'string' },
                      tags: {
                        type: 'object',
                        description: 'Resource tags',
                        additionalProperties: { type: 'string' },
                        example: { SampleTagName: 'SampleTagValue' }
                      }
                    },
                    'x-ms-azure-resource': true
                  }
                ],
                properties: {
                  properties: {
                    properties: {
                      code: {
                        description: 'Code of the status',
                        type: 'string'
                      },
                      message: {
                        description: 'Description of the status',
                        type: 'string'
                      }
                    },
                    'x-ms-client-flatten': true
                  }
                }
              }
            }
          }
        },
        parameterValues: {
          description: 'Dictionary of parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        customParameterValues: {
          description: 'Dictionary of custom parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        nonSecretParameterValues: {
          description: 'Dictionary of nonsecret parameter values',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        createdTime: {
          format: 'date-time',
          description: 'Timestamp of the connection creation',
          type: 'string'
        },
        changedTime: {
          format: 'date-time',
          description: 'Timestamp of last connection change',
          type: 'string'
        },
        api: {
          type: 'object',
          'x-abstract': true,
          additionalProperties: false,
          properties: {
            swagger: {
              type: 'object',
              description: 'The JSON representation of the swagger'
            },
            brandColor: { type: 'string', description: 'Brand color' },
            description: {
              type: 'string',
              description: 'The custom API description'
            },
            displayName: { type: 'string', description: 'The display name' },
            iconUri: { type: 'string', description: 'The icon URI' },
            name: { type: 'string', description: 'The name of the API' }
          },
          allOf: [
            {
              type: 'object',
              'x-abstract': true,
              additionalProperties: false,
              properties: {
                id: {
                  description: 'Resource reference id',
                  type: 'string'
                },
                type: {
                  description: 'Resource reference type',
                  type: 'string'
                }
              }
            }
          ]
        },
        testLinks: {
          description: 'Links to test the API connection',
          type: 'array',
          items: {
            description: 'API connection properties',
            type: 'object',
            additionalProperties: false,
            properties: {
              requestUri: { description: 'Test link request URI', type: 'string' },
              method: { description: 'HTTP Method', type: 'string' }
            }
          }
        }
      }
    }
  },
  allOf: [
    {
      description: 'A resource',
      type: 'object',
      additionalProperties: false,
      properties: {
        id: { description: 'Resource id', type: 'string', readOnly: true },
        name: {
          description: 'Resource name',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'Resource type',
          type: 'string',
          readOnly: true
        },
        location: { description: 'Resource location', type: 'string' },
        etag: { description: 'Resource ETag', type: 'string' },
        tags: {
          type: 'object',
          description: 'Resource tags',
          additionalProperties: { type: 'string' },
          example: { SampleTagName: 'SampleTagValue' }
        }
      },
      'x-ms-azure-resource': true
    }
  ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2016-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2016-06-01/logicAppsManagementClient.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

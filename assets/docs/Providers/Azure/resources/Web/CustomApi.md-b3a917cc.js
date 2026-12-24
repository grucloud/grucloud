// docs/Providers/Azure/resources/Web/CustomApi.md
var frontmatter = {
	"id": "CustomApi",
	"title": "CustomApi"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Replace a custom API",
			"id": "replace-a-custom-api",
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
var contentHtml = `<h1 id="custom-api">CustomApi</h1>
<p>Provides a <strong>CustomApi</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="replace-a-custom-api">Replace a custom API</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CustomApi&quot;,
    group: &quot;Web&quot;,
    name: &quot;myCustomApi&quot;,
    properties: () => ({
      properties: {
        capabilities: [],
        description: &quot;&quot;,
        displayName: &quot;testCustomApi&quot;,
        iconUri: &quot;/testIcon.svg&quot;,
        apiDefinitions: {
          originalSwaggerUrl: &quot;https://tempuri.org/swagger.json&quot;,
          swagger: {},
        },
        apiType: &quot;Rest&quot;,
      },
      id: &quot;/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/testResourceGroup/providers/Microsoft.Web/customApis/testCustomApi&quot;,
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CustomApi"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCustomApi"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">capabilities</span>: [],
        <span class="hljs-attr">description</span>: <span class="hljs-string">""</span>,
        <span class="hljs-attr">displayName</span>: <span class="hljs-string">"testCustomApi"</span>,
        <span class="hljs-attr">iconUri</span>: <span class="hljs-string">"/testIcon.svg"</span>,
        <span class="hljs-attr">apiDefinitions</span>: {
          <span class="hljs-attr">originalSwaggerUrl</span>: <span class="hljs-string">"https://tempuri.org/swagger.json"</span>,
          <span class="hljs-attr">swagger</span>: {},
        },
        <span class="hljs-attr">apiType</span>: <span class="hljs-string">"Rest"</span>,
      },
      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/testResourceGroup/providers/Microsoft.Web/customApis/testCustomApi"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  description: 'A custom API',
  additionalProperties: false,
  properties: {
    properties: {
      type: 'object',
      description: 'Custom API properties',
      additionalProperties: false,
      properties: {
        connectionParameters: {
          description: 'Connection parameters',
          type: 'object',
          additionalProperties: {
            description: 'Connection provider parameters',
            type: 'object',
            properties: {
              type: {
                description: 'Type of the parameter',
                enum: [
                  'string',
                  'securestring',
                  'secureobject',
                  'int',
                  'bool',
                  'object',
                  'array',
                  'oauthSetting',
                  'connection'
                ],
                type: 'string',
                'x-ms-enum': {
                  name: 'ConnectionParameterType',
                  modelAsString: false
                }
              },
              oAuthSettings: {
                description: 'OAuth settings for the connection provider',
                type: 'object',
                properties: {
                  identityProvider: { description: 'Identity provider', type: 'string' },
                  clientId: {
                    description: 'Resource provider client id',
                    type: 'string'
                  },
                  clientSecret: {
                    description: 'Client Secret needed for OAuth',
                    type: 'string'
                  },
                  scopes: {
                    description: 'OAuth scopes',
                    type: 'array',
                    items: { type: 'string' }
                  },
                  redirectUrl: { description: 'Url', type: 'string' },
                  properties: {
                    type: 'object',
                    description: 'Read only properties for this oauth setting.'
                  },
                  customParameters: {
                    description: 'OAuth parameters key is the name of parameter',
                    type: 'object',
                    additionalProperties: {
                      description: 'OAuth settings for the API',
                      type: 'object',
                      properties: {
                        value: {
                          description: 'Value of the setting',
                          type: 'string'
                        },
                        options: {
                          type: 'object',
                          description: 'Options available to this parameter'
                        },
                        uiDefinition: {
                          type: 'object',
                          description: 'UI definitions per culture as caller can specify the culture'
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        runtimeUrls: {
          type: 'array',
          description: 'Runtime URLs',
          items: { type: 'string' }
        },
        capabilities: {
          type: 'array',
          description: 'The custom API capabilities',
          items: { type: 'string' }
        },
        swagger: {
          type: 'object',
          description: 'The JSON representation of the swagger'
        },
        brandColor: { type: 'string', description: 'Brand color' },
        description: { type: 'string', description: 'The custom API description' },
        displayName: { type: 'string', description: 'The display name' },
        iconUri: { type: 'string', description: 'The icon URI' },
        backendService: {
          type: 'object',
          description: 'The API backend service',
          additionalProperties: false,
          properties: {
            serviceUrl: { type: 'string', description: 'The service URL' }
          }
        },
        apiDefinitions: {
          type: 'object',
          description: 'API Definitions',
          additionalProperties: false,
          properties: {
            originalSwaggerUrl: { type: 'string', description: 'The original swagger URL' },
            modifiedSwaggerUrl: { type: 'string', description: 'The modified swagger URL' }
          }
        },
        apiType: {
          type: 'string',
          description: 'The API type',
          enum: [ 'NotSpecified', 'Rest', 'Soap' ],
          'x-ms-enum': { name: 'ApiType', modelAsString: true }
        },
        wsdlDefinition: {
          type: 'object',
          description: 'The WSDL definition',
          additionalProperties: false,
          properties: {
            url: { type: 'string', description: 'The WSDL URL' },
            content: { type: 'string', description: 'The WSDL content' },
            service: {
              type: 'object',
              description: 'The service with name and endpoint names',
              additionalProperties: false,
              required: [ 'qualifiedName' ],
              properties: {
                qualifiedName: {
                  description: &quot;The service's qualified name&quot;,
                  type: 'string'
                },
                endpointQualifiedNames: {
                  type: 'array',
                  description: &quot;List of the endpoints' qualified names&quot;,
                  items: { type: 'string' }
                }
              }
            },
            importMethod: {
              type: 'string',
              description: 'The WSDL import method',
              enum: [ 'NotSpecified', 'SoapToRest', 'SoapPassThrough' ],
              'x-ms-enum': { name: 'WsdlImportMethod', modelAsString: true }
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
  type: 'object',
  description: 'A custom API',
  additionalProperties: false,
  properties: {
    properties: {
      type: 'object',
      description: 'Custom API properties',
      additionalProperties: false,
      properties: {
        connectionParameters: {
          description: 'Connection parameters',
          type: 'object',
          additionalProperties: {
            description: 'Connection provider parameters',
            type: 'object',
            properties: {
              type: {
                description: 'Type of the parameter',
                enum: [
                  'string',
                  'securestring',
                  'secureobject',
                  'int',
                  'bool',
                  'object',
                  'array',
                  'oauthSetting',
                  'connection'
                ],
                type: 'string',
                'x-ms-enum': {
                  name: 'ConnectionParameterType',
                  modelAsString: false
                }
              },
              oAuthSettings: {
                description: 'OAuth settings for the connection provider',
                type: 'object',
                properties: {
                  identityProvider: { description: 'Identity provider', type: 'string' },
                  clientId: {
                    description: 'Resource provider client id',
                    type: 'string'
                  },
                  clientSecret: {
                    description: 'Client Secret needed for OAuth',
                    type: 'string'
                  },
                  scopes: {
                    description: 'OAuth scopes',
                    type: 'array',
                    items: { type: 'string' }
                  },
                  redirectUrl: { description: 'Url', type: 'string' },
                  properties: {
                    type: 'object',
                    description: 'Read only properties for this oauth setting.'
                  },
                  customParameters: {
                    description: 'OAuth parameters key is the name of parameter',
                    type: 'object',
                    additionalProperties: {
                      description: 'OAuth settings for the API',
                      type: 'object',
                      properties: {
                        value: {
                          description: 'Value of the setting',
                          type: 'string'
                        },
                        options: {
                          type: 'object',
                          description: 'Options available to this parameter'
                        },
                        uiDefinition: {
                          type: 'object',
                          description: 'UI definitions per culture as caller can specify the culture'
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        },
        runtimeUrls: {
          type: 'array',
          description: 'Runtime URLs',
          items: { type: 'string' }
        },
        capabilities: {
          type: 'array',
          description: 'The custom API capabilities',
          items: { type: 'string' }
        },
        swagger: {
          type: 'object',
          description: 'The JSON representation of the swagger'
        },
        brandColor: { type: 'string', description: 'Brand color' },
        description: { type: 'string', description: 'The custom API description' },
        displayName: { type: 'string', description: 'The display name' },
        iconUri: { type: 'string', description: 'The icon URI' },
        backendService: {
          type: 'object',
          description: 'The API backend service',
          additionalProperties: false,
          properties: {
            serviceUrl: { type: 'string', description: 'The service URL' }
          }
        },
        apiDefinitions: {
          type: 'object',
          description: 'API Definitions',
          additionalProperties: false,
          properties: {
            originalSwaggerUrl: { type: 'string', description: 'The original swagger URL' },
            modifiedSwaggerUrl: { type: 'string', description: 'The modified swagger URL' }
          }
        },
        apiType: {
          type: 'string',
          description: 'The API type',
          enum: [ 'NotSpecified', 'Rest', 'Soap' ],
          'x-ms-enum': { name: 'ApiType', modelAsString: true }
        },
        wsdlDefinition: {
          type: 'object',
          description: 'The WSDL definition',
          additionalProperties: false,
          properties: {
            url: { type: 'string', description: 'The WSDL URL' },
            content: { type: 'string', description: 'The WSDL content' },
            service: {
              type: 'object',
              description: 'The service with name and endpoint names',
              additionalProperties: false,
              required: [ 'qualifiedName' ],
              properties: {
                qualifiedName: {
                  description: "The service's qualified name",
                  type: 'string'
                },
                endpointQualifiedNames: {
                  type: 'array',
                  description: "List of the endpoints' qualified names",
                  items: { type: 'string' }
                }
              }
            },
            importMethod: {
              type: 'string',
              description: 'The WSDL import method',
              enum: [ 'NotSpecified', 'SoapToRest', 'SoapPassThrough' ],
              'x-ms-enum': { name: 'WsdlImportMethod', modelAsString: true }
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

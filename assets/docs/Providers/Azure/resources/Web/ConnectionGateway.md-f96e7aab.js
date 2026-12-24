// docs/Providers/Azure/resources/Web/ConnectionGateway.md
var frontmatter = {
	"id": "ConnectionGateway",
	"title": "ConnectionGateway"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Replace a connection gateway definition",
			"id": "replace-a-connection-gateway-definition",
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
var contentHtml = `<h1 id="connection-gateway">ConnectionGateway</h1>
<p>Provides a <strong>ConnectionGateway</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="replace-a-connection-gateway-definition">Replace a connection gateway definition</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ConnectionGateway&quot;,
    group: &quot;Web&quot;,
    name: &quot;myConnectionGateway&quot;,
    properties: () => ({
      properties: {
        connectionGatewayInstallation: {
          id: &quot;/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/providers/Microsoft.Web/locations/westus/connectionGatewayInstallations/865dccd1-5d5c-45fe-b5a0-249d4de4134c&quot;,
        },
        contactInformation: [&quot;test123@microsoft.com&quot;],
        displayName: &quot;test123&quot;,
        machineName: &quot;TEST123&quot;,
        status: &quot;Installed&quot;,
        backendUri: &quot;https://WABI-WEST-US-redirect.analysis.windows.net&quot;,
      },
      id: &quot;/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/testResourceGroup/providers/Microsoft.Web/connectionGateways/test123&quot;,
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      connection: &quot;myConnection&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ConnectionGateway"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myConnectionGateway"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">connectionGatewayInstallation</span>: {
          <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/providers/Microsoft.Web/locations/westus/connectionGatewayInstallations/865dccd1-5d5c-45fe-b5a0-249d4de4134c"</span>,
        },
        <span class="hljs-attr">contactInformation</span>: [<span class="hljs-string">"test123@microsoft.com"</span>],
        <span class="hljs-attr">displayName</span>: <span class="hljs-string">"test123"</span>,
        <span class="hljs-attr">machineName</span>: <span class="hljs-string">"TEST123"</span>,
        <span class="hljs-attr">status</span>: <span class="hljs-string">"Installed"</span>,
        <span class="hljs-attr">backendUri</span>: <span class="hljs-string">"https://WABI-WEST-US-redirect.analysis.windows.net"</span>,
      },
      <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/testResourceGroup/providers/Microsoft.Web/connectionGateways/test123"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">connection</span>: <span class="hljs-string">"myConnection"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/Connection.md">Connection</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'The gateway definition',
  type: 'object',
  additionalProperties: false,
  properties: {
    properties: {
      properties: {
        connectionGatewayInstallation: {
          description: 'The gateway installation reference',
          type: 'object',
          properties: {
            location: {
              description: 'Resource reference location',
              type: 'string'
            },
            name: { description: 'Resource reference name', type: 'string' }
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
        contactInformation: {
          description: 'The gateway admin',
          type: 'array',
          items: { type: 'string' }
        },
        displayName: { description: 'The gateway display name', type: 'string' },
        description: { description: 'The gateway description', type: 'string' },
        machineName: {
          description: 'The machine name of the gateway',
          type: 'string'
        },
        status: { description: 'The gateway status', type: 'object' },
        backendUri: { description: 'The URI of the backend', type: 'string' }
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
  description: 'The gateway definition',
  type: 'object',
  additionalProperties: false,
  properties: {
    properties: {
      properties: {
        connectionGatewayInstallation: {
          description: 'The gateway installation reference',
          type: 'object',
          properties: {
            location: {
              description: 'Resource reference location',
              type: 'string'
            },
            name: { description: 'Resource reference name', type: 'string' }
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
        contactInformation: {
          description: 'The gateway admin',
          type: 'array',
          items: { type: 'string' }
        },
        displayName: { description: 'The gateway display name', type: 'string' },
        description: { description: 'The gateway description', type: 'string' },
        machineName: {
          description: 'The machine name of the gateway',
          type: 'string'
        },
        status: { description: 'The gateway status', type: 'object' },
        backendUri: { description: 'The URI of the backend', type: 'string' }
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

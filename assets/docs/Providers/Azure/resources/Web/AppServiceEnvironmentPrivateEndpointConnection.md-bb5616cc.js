// docs/Providers/Azure/resources/Web/AppServiceEnvironmentPrivateEndpointConnection.md
var frontmatter = {
	"id": "AppServiceEnvironmentPrivateEndpointConnection",
	"title": "AppServiceEnvironmentPrivateEndpointConnection"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Approves or rejects a private endpoint connection.",
			"id": "approves-or-rejects-a-private-endpoint-connection",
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
var contentHtml = `<h1 id="app-service-environment-private-endpoint-connection">AppServiceEnvironmentPrivateEndpointConnection</h1>
<p>Provides a <strong>AppServiceEnvironmentPrivateEndpointConnection</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="approves-or-rejects-a-private-endpoint-connection">Approves or rejects a private endpoint connection.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AppServiceEnvironmentPrivateEndpointConnection&quot;,
    group: &quot;Web&quot;,
    name: &quot;myAppServiceEnvironmentPrivateEndpointConnection&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;Approved by johndoe@company.com&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      name: &quot;myAppServiceEnvironment&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AppServiceEnvironmentPrivateEndpointConnection"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServiceEnvironmentPrivateEndpointConnection"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Approved by johndoe@company.com"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServiceEnvironment"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/AppServiceEnvironment.md">AppServiceEnvironment</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Private Endpoint Connection Approval ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      properties: {
        privateLinkServiceConnectionState: {
          description: 'The state of a private link connection',
          type: 'object',
          properties: {
            status: {
              description: 'Status of a private link connection',
              type: 'string'
            },
            description: {
              description: 'Description of a private link connection',
              type: 'string'
            },
            actionsRequired: {
              description: 'ActionsRequired for a private link connection',
              type: 'string'
            }
          }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'Private Endpoint Connection Approval ARM resource.',
  type: 'object',
  allOf: [
    {
      description: 'Azure proxy only resource. This resource is not tracked by Azure Resource Manager.',
      type: 'object',
      properties: {
        id: { description: 'Resource Id.', type: 'string', readOnly: true },
        name: {
          description: 'Resource Name.',
          type: 'string',
          readOnly: true
        },
        kind: { description: 'Kind of resource.', type: 'string' },
        type: {
          description: 'Resource type.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'Core resource properties',
      type: 'object',
      'x-ms-client-flatten': true,
      properties: {
        privateLinkServiceConnectionState: {
          description: 'The state of a private link connection',
          type: 'object',
          properties: {
            status: {
              description: 'Status of a private link connection',
              type: 'string'
            },
            description: {
              description: 'Description of a private link connection',
              type: 'string'
            },
            actionsRequired: {
              description: 'ActionsRequired for a private link connection',
              type: 'string'
            }
          }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/AppServiceEnvironments.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

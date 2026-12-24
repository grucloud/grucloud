// docs/Providers/Azure/resources/Web/WebAppPrivateEndpointConnectionSlot.md
var frontmatter = {
	"id": "WebAppPrivateEndpointConnectionSlot",
	"title": "WebAppPrivateEndpointConnectionSlot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Approves or rejects a private endpoint connection for a site.",
			"id": "approves-or-rejects-a-private-endpoint-connection-for-a-site",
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
var contentHtml = `<h1 id="web-app-private-endpoint-connection-slot">WebAppPrivateEndpointConnectionSlot</h1>
<p>Provides a <strong>WebAppPrivateEndpointConnectionSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="approves-or-rejects-a-private-endpoint-connection-for-a-site">Approves or rejects a private endpoint connection for a site.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebAppPrivateEndpointConnectionSlot&quot;,
    group: &quot;Web&quot;,
    name: &quot;myWebAppPrivateEndpointConnectionSlot&quot;,
    properties: () => ({
      properties: {
        privateLinkServiceConnectionState: {
          status: &quot;Approved&quot;,
          description: &quot;Approved by admin.&quot;,
          actionsRequired: &quot;&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      name: &quot;myWebApp&quot;,
      slot: &quot;myWebAppSlot&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebAppPrivateEndpointConnectionSlot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myWebAppPrivateEndpointConnectionSlot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">privateLinkServiceConnectionState</span>: {
          <span class="hljs-attr">status</span>: <span class="hljs-string">"Approved"</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Approved by admin."</span>,
          <span class="hljs-attr">actionsRequired</span>: <span class="hljs-string">""</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myWebApp"</span>,
      <span class="hljs-attr">slot</span>: <span class="hljs-string">"myWebAppSlot"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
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
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/WebApps.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

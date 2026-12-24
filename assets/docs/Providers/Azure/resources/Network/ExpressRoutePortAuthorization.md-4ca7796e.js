// docs/Providers/Azure/resources/Network/ExpressRoutePortAuthorization.md
var frontmatter = {
	"id": "ExpressRoutePortAuthorization",
	"title": "ExpressRoutePortAuthorization"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create ExpressRoutePort Authorization",
			"id": "create-express-route-port-authorization",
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
var contentHtml = `<h1 id="express-route-port-authorization">ExpressRoutePortAuthorization</h1>
<p>Provides a <strong>ExpressRoutePortAuthorization</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-express-route-port-authorization">Create ExpressRoutePort Authorization</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ExpressRoutePortAuthorization&quot;,
    group: &quot;Network&quot;,
    name: &quot;myExpressRoutePortAuthorization&quot;,
    properties: () => ({ properties: {} }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      expressRoutePort: &quot;myExpressRoutePortAuthorization&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ExpressRoutePortAuthorization"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myExpressRoutePortAuthorization"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: {} }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">expressRoutePort</span>: <span class="hljs-string">"myExpressRoutePortAuthorization"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/ExpressRoutePortAuthorization.md">ExpressRoutePortAuthorization</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  title: 'ExpressRoute Port Authorization',
  description: 'ExpressRoutePort Authorization resource definition.',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'ExpressRoutePort properties.',
      type: 'object',
      title: 'ExpressRoute Port Authorization Properties',
      properties: {
        authorizationKey: {
          readOnly: true,
          type: 'string',
          description: 'The authorization key.'
        },
        authorizationUseStatus: {
          readOnly: true,
          type: 'string',
          description: 'The authorization use status.',
          enum: [ 'Available', 'InUse' ],
          'x-ms-enum': {
            name: 'ExpressRoutePortAuthorizationUseStatus',
            modelAsString: true
          }
        },
        circuitResourceUri: {
          readOnly: true,
          type: 'string',
          description: 'The reference to the ExpressRoute circuit resource using the authorization.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the authorization resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: {
      readOnly: true,
      type: 'string',
      description: 'Type of the resource.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ]
}
" style="position: relative;">{
  type: 'object',
  title: 'ExpressRoute Port Authorization',
  description: 'ExpressRoutePort Authorization resource definition.',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'ExpressRoutePort properties.',
      type: 'object',
      title: 'ExpressRoute Port Authorization Properties',
      properties: {
        authorizationKey: {
          readOnly: true,
          type: 'string',
          description: 'The authorization key.'
        },
        authorizationUseStatus: {
          readOnly: true,
          type: 'string',
          description: 'The authorization use status.',
          enum: [ 'Available', 'InUse' ],
          'x-ms-enum': {
            name: 'ExpressRoutePortAuthorizationUseStatus',
            modelAsString: true
          }
        },
        circuitResourceUri: {
          readOnly: true,
          type: 'string',
          description: 'The reference to the ExpressRoute circuit resource using the authorization.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the authorization resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    name: {
      type: 'string',
      description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    },
    type: {
      readOnly: true,
      type: 'string',
      description: 'Type of the resource.'
    }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ]
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/expressRoutePort.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/Web/AppServiceEnvironmentAseV3NetworkingConfiguration.md
var frontmatter = {
	"id": "AppServiceEnvironmentAseV3NetworkingConfiguration",
	"title": "AppServiceEnvironmentAseV3NetworkingConfiguration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update networking configuration of an App Service Environment.",
			"id": "update-networking-configuration-of-an-app-service-environment",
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
var contentHtml = `<h1 id="app-service-environment-ase-v3-networking-configuration">AppServiceEnvironmentAseV3NetworkingConfiguration</h1>
<p>Provides a <strong>AppServiceEnvironmentAseV3NetworkingConfiguration</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-networking-configuration-of-an-app-service-environment">Update networking configuration of an App Service Environment.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AppServiceEnvironmentAseV3NetworkingConfiguration&quot;,
    group: &quot;Web&quot;,
    name: &quot;myAppServiceEnvironmentAseV3NetworkingConfiguration&quot;,
    properties: () => ({
      properties: { ftpEnabled: true, remoteDebugEnabled: true },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      name: &quot;myAppServiceEnvironment&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AppServiceEnvironmentAseV3NetworkingConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServiceEnvironmentAseV3NetworkingConfiguration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">ftpEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">remoteDebugEnabled</span>: <span class="hljs-literal">true</span> },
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
  description: 'Full view of networking configuration for an ASE.',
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
      description: 'AseV3NetworkingConfiguration resource specific properties',
      type: 'object',
      properties: {
        windowsOutboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        linuxOutboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        externalInboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        internalInboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        allowNewPrivateEndpointConnections: {
          description: 'Property to enable and disable new private endpoint connection creation on ASE',
          type: 'boolean'
        },
        ftpEnabled: {
          description: 'Property to enable and disable FTP on ASEV3',
          type: 'boolean'
        },
        remoteDebugEnabled: {
          description: 'Property to enable and disable Remote Debug on ASEV3',
          type: 'boolean'
        },
        inboundIpAddressOverride: {
          description: 'Customer provided Inbound IP Address. Only able to be set on Ase create.',
          type: 'string'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Full view of networking configuration for an ASE.',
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
      description: 'AseV3NetworkingConfiguration resource specific properties',
      type: 'object',
      properties: {
        windowsOutboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        linuxOutboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        externalInboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        internalInboundIpAddresses: { type: 'array', items: { type: 'string' }, readOnly: true },
        allowNewPrivateEndpointConnections: {
          description: 'Property to enable and disable new private endpoint connection creation on ASE',
          type: 'boolean'
        },
        ftpEnabled: {
          description: 'Property to enable and disable FTP on ASEV3',
          type: 'boolean'
        },
        remoteDebugEnabled: {
          description: 'Property to enable and disable Remote Debug on ASEV3',
          type: 'boolean'
        },
        inboundIpAddressOverride: {
          description: 'Customer provided Inbound IP Address. Only able to be set on Ase create.',
          type: 'string'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/AppServiceEnvironments.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

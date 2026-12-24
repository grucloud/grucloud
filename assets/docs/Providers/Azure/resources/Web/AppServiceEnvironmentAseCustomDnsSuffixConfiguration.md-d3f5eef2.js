// docs/Providers/Azure/resources/Web/AppServiceEnvironmentAseCustomDnsSuffixConfiguration.md
var frontmatter = {
	"id": "AppServiceEnvironmentAseCustomDnsSuffixConfiguration",
	"title": "AppServiceEnvironmentAseCustomDnsSuffixConfiguration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update ASE custom DNS suffix configuration",
			"id": "update-ase-custom-dns-suffix-configuration",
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
var contentHtml = `<h1 id="app-service-environment-ase-custom-dns-suffix-configuration">AppServiceEnvironmentAseCustomDnsSuffixConfiguration</h1>
<p>Provides a <strong>AppServiceEnvironmentAseCustomDnsSuffixConfiguration</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-ase-custom-dns-suffix-configuration">Update ASE custom DNS suffix configuration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;AppServiceEnvironmentAseCustomDnsSuffixConfiguration&quot;,
    group: &quot;Web&quot;,
    name: &quot;myAppServiceEnvironmentAseCustomDnsSuffixConfiguration&quot;,
    properties: () => ({
      properties: {
        dnsSuffix: &quot;contoso.com&quot;,
        certificateUrl: &quot;https://test-kv.vault.azure.net/secrets/contosocert&quot;,
        keyVaultReferenceIdentity:
          &quot;/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourcegroups/test-rg/providers/microsoft.managedidentity/userassignedidentities/test-user-mi&quot;,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"AppServiceEnvironmentAseCustomDnsSuffixConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myAppServiceEnvironmentAseCustomDnsSuffixConfiguration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">dnsSuffix</span>: <span class="hljs-string">"contoso.com"</span>,
        <span class="hljs-attr">certificateUrl</span>: <span class="hljs-string">"https://test-kv.vault.azure.net/secrets/contosocert"</span>,
        <span class="hljs-attr">keyVaultReferenceIdentity</span>:
          <span class="hljs-string">"/subscriptions/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourcegroups/test-rg/providers/microsoft.managedidentity/userassignedidentities/test-user-mi"</span>,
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
  description: 'Full view of the custom domain suffix configuration for ASEv3.',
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
      description: 'CustomDnsSuffixConfiguration resource specific properties',
      type: 'object',
      properties: {
        provisioningState: {
          enum: [ 'Succeeded', 'Failed', 'Degraded', 'InProgress' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': {
            name: 'CustomDnsSuffixProvisioningState',
            modelAsString: false
          }
        },
        provisioningDetails: { type: 'string', readOnly: true },
        dnsSuffix: {
          description: 'The default custom domain suffix to use for all sites deployed on the ASE.',
          type: 'string'
        },
        certificateUrl: {
          description: 'The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.',
          type: 'string'
        },
        keyVaultReferenceIdentity: {
          description: 'The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.',
          type: 'string'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Full view of the custom domain suffix configuration for ASEv3.',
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
      description: 'CustomDnsSuffixConfiguration resource specific properties',
      type: 'object',
      properties: {
        provisioningState: {
          enum: [ 'Succeeded', 'Failed', 'Degraded', 'InProgress' ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': {
            name: 'CustomDnsSuffixProvisioningState',
            modelAsString: false
          }
        },
        provisioningDetails: { type: 'string', readOnly: true },
        dnsSuffix: {
          description: 'The default custom domain suffix to use for all sites deployed on the ASE.',
          type: 'string'
        },
        certificateUrl: {
          description: 'The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.',
          type: 'string'
        },
        keyVaultReferenceIdentity: {
          description: 'The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.',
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

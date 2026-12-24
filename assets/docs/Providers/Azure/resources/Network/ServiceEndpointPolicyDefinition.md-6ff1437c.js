// docs/Providers/Azure/resources/Network/ServiceEndpointPolicyDefinition.md
var frontmatter = {
	"id": "ServiceEndpointPolicyDefinition",
	"title": "ServiceEndpointPolicyDefinition"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create service endpoint policy definition",
			"id": "create-service-endpoint-policy-definition",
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
var contentHtml = `<h1 id="service-endpoint-policy-definition">ServiceEndpointPolicyDefinition</h1>
<p>Provides a <strong>ServiceEndpointPolicyDefinition</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-service-endpoint-policy-definition">Create service endpoint policy definition</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ServiceEndpointPolicyDefinition&quot;,
    group: &quot;Network&quot;,
    name: &quot;myServiceEndpointPolicyDefinition&quot;,
    properties: () => ({
      properties: {
        description: &quot;Storage Service EndpointPolicy Definition&quot;,
        service: &quot;Microsoft.Storage&quot;,
        serviceResources: [
          &quot;/subscriptions/subid1&quot;,
          &quot;/subscriptions/subid1/resourceGroups/storageRg&quot;,
          &quot;/subscriptions/subid1/resourceGroups/storageRg/providers/Microsoft.Storage/storageAccounts/stAccount&quot;,
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      serviceEndpointPolicy: &quot;myServiceEndpointPolicy&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ServiceEndpointPolicyDefinition"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myServiceEndpointPolicyDefinition"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">description</span>: <span class="hljs-string">"Storage Service EndpointPolicy Definition"</span>,
        <span class="hljs-attr">service</span>: <span class="hljs-string">"Microsoft.Storage"</span>,
        <span class="hljs-attr">serviceResources</span>: [
          <span class="hljs-string">"/subscriptions/subid1"</span>,
          <span class="hljs-string">"/subscriptions/subid1/resourceGroups/storageRg"</span>,
          <span class="hljs-string">"/subscriptions/subid1/resourceGroups/storageRg/providers/Microsoft.Storage/storageAccounts/stAccount"</span>,
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">serviceEndpointPolicy</span>: <span class="hljs-string">"myServiceEndpointPolicy"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/ServiceEndpointPolicy.md">ServiceEndpointPolicy</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the service endpoint policy definition.',
      properties: {
        description: {
          type: 'string',
          description: 'A description for this rule. Restricted to 140 chars.'
        },
        service: { type: 'string', description: 'Service endpoint name.' },
        serviceResources: {
          type: 'array',
          items: { type: 'string' },
          description: 'A list of service resources.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the service endpoint policy definition resource.',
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
    type: { type: 'string', description: 'The type of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Service Endpoint policy definitions.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the service endpoint policy definition.',
      properties: {
        description: {
          type: 'string',
          description: 'A description for this rule. Restricted to 140 chars.'
        },
        service: { type: 'string', description: 'Service endpoint name.' },
        serviceResources: {
          type: 'array',
          items: { type: 'string' },
          description: 'A list of service resources.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the service endpoint policy definition resource.',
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
    type: { type: 'string', description: 'The type of the resource.' }
  },
  allOf: [
    {
      properties: { id: { type: 'string', description: 'Resource ID.' } },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'Service Endpoint policy definitions.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/serviceEndpointPolicy.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

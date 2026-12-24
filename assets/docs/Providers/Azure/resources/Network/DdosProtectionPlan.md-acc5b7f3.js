// docs/Providers/Azure/resources/Network/DdosProtectionPlan.md
var frontmatter = {
	"id": "DdosProtectionPlan",
	"title": "DdosProtectionPlan"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create DDoS protection plan",
			"id": "create-d-do-s-protection-plan",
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
var contentHtml = `<h1 id="ddos-protection-plan">DdosProtectionPlan</h1>
<p>Provides a <strong>DdosProtectionPlan</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-d-do-s-protection-plan">Create DDoS protection plan</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DdosProtectionPlan&quot;,
    group: &quot;Network&quot;,
    name: &quot;myDdosProtectionPlan&quot;,
    properties: () => ({ location: &quot;westus&quot;, properties: {} }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DdosProtectionPlan"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDdosProtectionPlan"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>, <span class="hljs-attr">properties</span>: {} }),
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
  description: 'A DDoS protection plan in a resource group.',
  'x-ms-azure-resource': true,
  properties: {
    id: { readOnly: true, type: 'string', description: 'Resource ID.' },
    name: { readOnly: true, type: 'string', description: 'Resource name.' },
    type: { readOnly: true, type: 'string', description: 'Resource type.' },
    location: { type: 'string', description: 'Resource location.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'Resource tags.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the DDoS protection plan.',
      properties: {
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the DDoS protection plan resource. It uniquely identifies the resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the DDoS protection plan resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        virtualNetworks: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of virtual networks associated with the DDoS protection plan resource. This list is read-only.'
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  }
}
" style="position: relative;">{
  description: 'A DDoS protection plan in a resource group.',
  'x-ms-azure-resource': true,
  properties: {
    id: { readOnly: true, type: 'string', description: 'Resource ID.' },
    name: { readOnly: true, type: 'string', description: 'Resource name.' },
    type: { readOnly: true, type: 'string', description: 'Resource type.' },
    location: { type: 'string', description: 'Resource location.' },
    tags: {
      type: 'object',
      additionalProperties: { type: 'string' },
      description: 'Resource tags.'
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the DDoS protection plan.',
      properties: {
        resourceGuid: {
          readOnly: true,
          type: 'string',
          description: 'The resource GUID property of the DDoS protection plan resource. It uniquely identifies the resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.'
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the DDoS protection plan resource.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        virtualNetworks: {
          readOnly: true,
          type: 'array',
          items: {
            properties: { id: { type: 'string', description: 'Resource ID.' } },
            description: 'Reference to another subresource.',
            'x-ms-azure-resource': true
          },
          description: 'The list of virtual networks associated with the DDoS protection plan resource. This list is read-only.'
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/ddosProtectionPlan.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

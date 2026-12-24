// docs/Providers/Azure/resources/DomainRegistration/DomainOwnershipIdentifier.md
var frontmatter = {
	"id": "DomainOwnershipIdentifier",
	"title": "DomainOwnershipIdentifier"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create App Service Domain OwnershipIdentifier",
			"id": "create-app-service-domain-ownership-identifier",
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
var contentHtml = `<h1 id="domain-ownership-identifier">DomainOwnershipIdentifier</h1>
<p>Provides a <strong>DomainOwnershipIdentifier</strong> from the <strong>DomainRegistration</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-app-service-domain-ownership-identifier">Create App Service Domain OwnershipIdentifier</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DomainOwnershipIdentifier&quot;,
    group: &quot;DomainRegistration&quot;,
    name: &quot;myDomainOwnershipIdentifier&quot;,
    properties: () => ({ properties: { ownershipId: &quot;SampleOwnershipId&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      domain: &quot;myDomainOwnershipIdentifier&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DomainOwnershipIdentifier"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DomainRegistration"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDomainOwnershipIdentifier"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">ownershipId</span>: <span class="hljs-string">"SampleOwnershipId"</span> } }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">domain</span>: <span class="hljs-string">"myDomainOwnershipIdentifier"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../DomainRegistration/DomainOwnershipIdentifier.md">DomainOwnershipIdentifier</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Domain ownership Identifier.',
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
      description: 'DomainOwnershipIdentifier resource specific properties',
      type: 'object',
      properties: { ownershipId: { description: 'Ownership Id.', type: 'string' } },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Domain ownership Identifier.',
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
      description: 'DomainOwnershipIdentifier resource specific properties',
      type: 'object',
      properties: { ownershipId: { description: 'Ownership Id.', type: 'string' } },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.DomainRegistration/stable/2022-03-01/Domains.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

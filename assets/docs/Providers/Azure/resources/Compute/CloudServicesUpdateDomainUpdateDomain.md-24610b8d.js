// docs/Providers/Azure/resources/Compute/CloudServicesUpdateDomainUpdateDomain.md
var frontmatter = {
	"id": "CloudServicesUpdateDomainUpdateDomain",
	"title": "CloudServicesUpdateDomainUpdateDomain"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update Cloud Service to specified Domain",
			"id": "update-cloud-service-to-specified-domain",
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
var contentHtml = `<h1 id="cloud-services-update-domain-update-domain">CloudServicesUpdateDomainUpdateDomain</h1>
<p>Provides a <strong>CloudServicesUpdateDomainUpdateDomain</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-cloud-service-to-specified-domain">Update Cloud Service to specified Domain</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CloudServicesUpdateDomainUpdateDomain&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myCloudServicesUpdateDomainUpdateDomain&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      cloudService: &quot;myCloudService&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CloudServicesUpdateDomainUpdateDomain"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCloudServicesUpdateDomainUpdateDomain"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">cloudService</span>: <span class="hljs-string">"myCloudService"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/CloudService.md">CloudService</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Defines an update domain for the cloud service.',
  type: 'object',
  properties: {
    id: { description: 'Resource Id', type: 'string', readOnly: true },
    name: { description: 'Resource Name', type: 'string', readOnly: true }
  }
}
" style="position: relative;">{
  description: 'Defines an update domain for the cloud service.',
  type: 'object',
  properties: {
    id: { description: 'Resource Id', type: 'string', readOnly: true },
    name: { description: 'Resource Name', type: 'string', readOnly: true }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-04-04</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/CloudserviceRP/stable/2022-04-04/cloudService.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

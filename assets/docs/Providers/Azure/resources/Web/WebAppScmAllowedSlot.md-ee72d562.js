// docs/Providers/Azure/resources/Web/WebAppScmAllowedSlot.md
var frontmatter = {
	"id": "WebAppScmAllowedSlot",
	"title": "WebAppScmAllowedSlot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Update SCM Allowed",
			"id": "update-scm-allowed",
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
var contentHtml = `<h1 id="web-app-scm-allowed-slot">WebAppScmAllowedSlot</h1>
<p>Provides a <strong>WebAppScmAllowedSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="update-scm-allowed">Update SCM Allowed</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;WebAppScmAllowedSlot&quot;,
    group: &quot;Web&quot;,
    name: &quot;myWebAppScmAllowedSlot&quot;,
    properties: () => ({ properties: { allow: true } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      name: &quot;myWebApp&quot;,
      slot: &quot;myWebAppSlot&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"WebAppScmAllowedSlot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myWebAppScmAllowedSlot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">allow</span>: <span class="hljs-literal">true</span> } }),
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
  description: 'Publishing Credentials Policies parameters.',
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
      description: 'CsmPublishingCredentialsPoliciesEntity resource specific properties',
      required: [ 'allow' ],
      type: 'object',
      properties: {
        allow: {
          description: '<code>true</code> to allow access to a publishing method; otherwise, <code>false</code>.',
          type: 'boolean'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Publishing Credentials Policies parameters.',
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
      description: 'CsmPublishingCredentialsPoliciesEntity resource specific properties',
      required: [ 'allow' ],
      type: 'object',
      properties: {
        allow: {
          description: '&lt;code&gt;true&lt;/code&gt; to allow access to a publishing method; otherwise, &lt;code&gt;false&lt;/code&gt;.',
          type: 'boolean'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/WebApps.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

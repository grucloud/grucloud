// docs/Providers/Azure/resources/Web/StaticSiteLinkedBackendForBuild.md
var frontmatter = {
	"id": "StaticSiteLinkedBackendForBuild",
	"title": "StaticSiteLinkedBackendForBuild"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Link a backend to a static site build",
			"id": "link-a-backend-to-a-static-site-build",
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
var contentHtml = `<h1 id="static-site-linked-backend-for-build">StaticSiteLinkedBackendForBuild</h1>
<p>Provides a <strong>StaticSiteLinkedBackendForBuild</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="link-a-backend-to-a-static-site-build">Link a backend to a static site build</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;StaticSiteLinkedBackendForBuild&quot;,
    group: &quot;Web&quot;,
    name: &quot;myStaticSiteLinkedBackendForBuild&quot;,
    properties: () => ({
      properties: {
        backendResourceId:
          &quot;/subscription/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/backendRg/providers/Microsoft.Web/sites/testBackend&quot;,
        region: &quot;West US 2&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      staticSiteLinkedBackend: &quot;myStaticSiteLinkedBackend&quot;,
      name: &quot;myStaticSite&quot;,
      environment: &quot;myStaticSiteBuild&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"StaticSiteLinkedBackendForBuild"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myStaticSiteLinkedBackendForBuild"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">backendResourceId</span>:
          <span class="hljs-string">"/subscription/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/backendRg/providers/Microsoft.Web/sites/testBackend"</span>,
        <span class="hljs-attr">region</span>: <span class="hljs-string">"West US 2"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">staticSiteLinkedBackend</span>: <span class="hljs-string">"myStaticSiteLinkedBackend"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myStaticSite"</span>,
      <span class="hljs-attr">environment</span>: <span class="hljs-string">"myStaticSiteBuild"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/StaticSiteLinkedBackend.md">StaticSiteLinkedBackend</a></li>
<li><a href="../Web/StaticSite.md">StaticSite</a></li>
<li><a href="../Web/StaticSiteBuild.md">StaticSiteBuild</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Static Site Linked Backend ARM resource.',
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
      description: 'StaticSiteLinkedBackendARMResource resource specific properties',
      type: 'object',
      properties: {
        backendResourceId: {
          description: 'The resource id of the backend linked to the static site',
          type: 'string'
        },
        region: {
          description: 'The region of the backend linked to the static site',
          type: 'string'
        },
        createdOn: {
          format: 'date-time',
          description: 'The date and time on which the backend was linked to the static site.',
          type: 'string',
          readOnly: true
        },
        provisioningState: {
          description: 'The provisioning state of the linking process.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Static Site Linked Backend ARM resource.',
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
      description: 'StaticSiteLinkedBackendARMResource resource specific properties',
      type: 'object',
      properties: {
        backendResourceId: {
          description: 'The resource id of the backend linked to the static site',
          type: 'string'
        },
        region: {
          description: 'The region of the backend linked to the static site',
          type: 'string'
        },
        createdOn: {
          format: 'date-time',
          description: 'The date and time on which the backend was linked to the static site.',
          type: 'string',
          readOnly: true
        },
        provisioningState: {
          description: 'The provisioning state of the linking process.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/web/resource-manager/Microsoft.Web/stable/2022-03-01/StaticSites.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

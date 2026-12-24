// docs/Providers/Azure/resources/Web/UserProvidedFunctionAppForStaticSite.md
var frontmatter = {
	"id": "UserProvidedFunctionAppForStaticSite",
	"title": "UserProvidedFunctionAppForStaticSite"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Register a user provided function app with a static site",
			"id": "register-a-user-provided-function-app-with-a-static-site",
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
var contentHtml = `<h1 id="user-provided-function-app-for-static-site">UserProvidedFunctionAppForStaticSite</h1>
<p>Provides a <strong>UserProvidedFunctionAppForStaticSite</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="register-a-user-provided-function-app-with-a-static-site">Register a user provided function app with a static site</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;UserProvidedFunctionAppForStaticSite&quot;,
    group: &quot;Web&quot;,
    name: &quot;myUserProvidedFunctionAppForStaticSite&quot;,
    properties: () => ({
      properties: {
        functionAppResourceId:
          &quot;/subscription/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/functionRG/providers/Microsoft.Web/sites/testFunctionApp&quot;,
        functionAppRegion: &quot;West US 2&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      userProvidedFunctionAppForStaticSiteBuild:
        &quot;myUserProvidedFunctionAppForStaticSiteBuild&quot;,
      name: &quot;myStaticSite&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"UserProvidedFunctionAppForStaticSite"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Web"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myUserProvidedFunctionAppForStaticSite"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">functionAppResourceId</span>:
          <span class="hljs-string">"/subscription/34adfa4f-cedf-4dc0-ba29-b6d1a69ab345/resourceGroups/functionRG/providers/Microsoft.Web/sites/testFunctionApp"</span>,
        <span class="hljs-attr">functionAppRegion</span>: <span class="hljs-string">"West US 2"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">userProvidedFunctionAppForStaticSiteBuild</span>:
        <span class="hljs-string">"myUserProvidedFunctionAppForStaticSiteBuild"</span>,
      <span class="hljs-attr">name</span>: <span class="hljs-string">"myStaticSite"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/UserProvidedFunctionAppForStaticSiteBuild.md">UserProvidedFunctionAppForStaticSiteBuild</a></li>
<li><a href="../Web/StaticSite.md">StaticSite</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Static Site User Provided Function App ARM resource.',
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
      description: 'StaticSiteUserProvidedFunctionAppARMResource resource specific properties',
      type: 'object',
      properties: {
        functionAppResourceId: {
          description: 'The resource id of the function app registered with the static site',
          type: 'string'
        },
        functionAppRegion: {
          description: 'The region of the function app registered with the static site',
          type: 'string'
        },
        createdOn: {
          format: 'date-time',
          description: 'The date and time on which the function app was registered with the static site.',
          type: 'string',
          readOnly: true
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Static Site User Provided Function App ARM resource.',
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
      description: 'StaticSiteUserProvidedFunctionAppARMResource resource specific properties',
      type: 'object',
      properties: {
        functionAppResourceId: {
          description: 'The resource id of the function app registered with the static site',
          type: 'string'
        },
        functionAppRegion: {
          description: 'The region of the function app registered with the static site',
          type: 'string'
        },
        createdOn: {
          format: 'date-time',
          description: 'The date and time on which the function app was registered with the static site.',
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

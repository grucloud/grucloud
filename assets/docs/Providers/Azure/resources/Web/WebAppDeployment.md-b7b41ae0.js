// docs/Providers/Azure/resources/Web/WebAppDeployment.md
var frontmatter = {
	"id": "WebAppDeployment",
	"title": "WebAppDeployment"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": []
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
var contentHtml = `<h1 id="web-app-deployment">WebAppDeployment</h1>
<p>Provides a <strong>WebAppDeployment</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'User credentials used for publishing activity.',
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
      description: 'Deployment resource specific properties',
      type: 'object',
      properties: {
        status: {
          format: 'int32',
          description: 'Deployment status.',
          type: 'integer'
        },
        message: {
          description: 'Details about deployment status.',
          type: 'string'
        },
        author: { description: 'Who authored the deployment.', type: 'string' },
        deployer: {
          description: 'Who performed the deployment.',
          type: 'string'
        },
        author_email: { description: 'Author email.', type: 'string' },
        start_time: {
          format: 'date-time',
          description: 'Start time.',
          type: 'string'
        },
        end_time: {
          format: 'date-time',
          description: 'End time.',
          type: 'string'
        },
        active: {
          description: 'True if deployment is currently active, false if completed and null if not started.',
          type: 'boolean'
        },
        details: { description: 'Details on deployment.', type: 'string' }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'User credentials used for publishing activity.',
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
      description: 'Deployment resource specific properties',
      type: 'object',
      properties: {
        status: {
          format: 'int32',
          description: 'Deployment status.',
          type: 'integer'
        },
        message: {
          description: 'Details about deployment status.',
          type: 'string'
        },
        author: { description: 'Who authored the deployment.', type: 'string' },
        deployer: {
          description: 'Who performed the deployment.',
          type: 'string'
        },
        author_email: { description: 'Author email.', type: 'string' },
        start_time: {
          format: 'date-time',
          description: 'Start time.',
          type: 'string'
        },
        end_time: {
          format: 'date-time',
          description: 'End time.',
          type: 'string'
        },
        active: {
          description: 'True if deployment is currently active, false if completed and null if not started.',
          type: 'boolean'
        },
        details: { description: 'Details on deployment.', type: 'string' }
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

// docs/Providers/Azure/resources/Web/WebAppInstanceFunctionSlot.md
var frontmatter = {
	"id": "WebAppInstanceFunctionSlot",
	"title": "WebAppInstanceFunctionSlot"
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
var contentHtml = `<h1 id="web-app-instance-function-slot">WebAppInstanceFunctionSlot</h1>
<p>Provides a <strong>WebAppInstanceFunctionSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Function information.',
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
      description: 'FunctionEnvelope resource specific properties',
      type: 'object',
      properties: {
        function_app_id: { description: 'Function App ID.', type: 'string' },
        script_root_path_href: { description: 'Script root path URI.', type: 'string' },
        script_href: { description: 'Script URI.', type: 'string' },
        config_href: { description: 'Config URI.', type: 'string' },
        test_data_href: { description: 'Test data URI.', type: 'string' },
        secrets_file_href: { description: 'Secrets file URI.', type: 'string' },
        href: { description: 'Function URI.', type: 'string' },
        config: { description: 'Config information.', type: 'object' },
        files: {
          description: 'File list.',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        test_data: {
          description: 'Test data used when testing via the Azure Portal.',
          type: 'string'
        },
        invoke_url_template: { description: 'The invocation URL', type: 'string' },
        language: { description: 'The function language', type: 'string' },
        isDisabled: {
          description: 'Gets or sets a value indicating whether the function is disabled',
          type: 'boolean'
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Function information.',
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
      description: 'FunctionEnvelope resource specific properties',
      type: 'object',
      properties: {
        function_app_id: { description: 'Function App ID.', type: 'string' },
        script_root_path_href: { description: 'Script root path URI.', type: 'string' },
        script_href: { description: 'Script URI.', type: 'string' },
        config_href: { description: 'Config URI.', type: 'string' },
        test_data_href: { description: 'Test data URI.', type: 'string' },
        secrets_file_href: { description: 'Secrets file URI.', type: 'string' },
        href: { description: 'Function URI.', type: 'string' },
        config: { description: 'Config information.', type: 'object' },
        files: {
          description: 'File list.',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        test_data: {
          description: 'Test data used when testing via the Azure Portal.',
          type: 'string'
        },
        invoke_url_template: { description: 'The invocation URL', type: 'string' },
        language: { description: 'The function language', type: 'string' },
        isDisabled: {
          description: 'Gets or sets a value indicating whether the function is disabled',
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

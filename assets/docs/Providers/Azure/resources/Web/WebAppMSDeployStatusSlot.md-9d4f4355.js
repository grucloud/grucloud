// docs/Providers/Azure/resources/Web/WebAppMSDeployStatusSlot.md
var frontmatter = {
	"id": "WebAppMSDeployStatusSlot",
	"title": "WebAppMSDeployStatusSlot"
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
var contentHtml = `<h1 id="web-app-ms-deploy-status-slot">WebAppMSDeployStatusSlot</h1>
<p>Provides a <strong>WebAppMSDeployStatusSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'MSDeploy ARM PUT information',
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
      description: 'Core resource properties',
      type: 'object',
      properties: {
        addOnPackages: {
          description: 'List of Add-On packages. Add-On packages implicitly enable the Do Not Delete MSDeploy rule.',
          type: 'array',
          items: {
            description: 'MSDeploy ARM PUT core information',
            type: 'object',
            properties: {
              packageUri: { description: 'Package URI', type: 'string' },
              connectionString: { description: 'SQL Connection String', type: 'string' },
              dbType: { description: 'Database Type', type: 'string' },
              setParametersXmlFileUri: {
                description: 'URI of MSDeploy Parameters file. Must not be set if SetParameters is used.',
                type: 'string'
              },
              setParameters: {
                description: 'MSDeploy Parameters. Must not be set if SetParametersXmlFileUri is used.',
                type: 'object',
                additionalProperties: { type: 'string' }
              },
              skipAppData: {
                description: 'Controls whether the MSDeploy operation skips the App_Data directory.\\n' +
                  'If set to <code>true</code>, the existing App_Data directory on the destination\\n' +
                  'will not be deleted, and any App_Data directory in the source will be ignored.\\n' +
                  'Setting is <code>false</code> by default.',
                type: 'boolean'
              },
              appOffline: {
                description: 'Sets the AppOffline rule while the MSDeploy operation executes.\\n' +
                  'Setting is <code>false</code> by default.',
                type: 'boolean'
              }
            }
          },
          'x-ms-identifiers': [ 'packageUri' ]
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'MSDeploy ARM PUT information',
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
      description: 'Core resource properties',
      type: 'object',
      properties: {
        addOnPackages: {
          description: 'List of Add-On packages. Add-On packages implicitly enable the Do Not Delete MSDeploy rule.',
          type: 'array',
          items: {
            description: 'MSDeploy ARM PUT core information',
            type: 'object',
            properties: {
              packageUri: { description: 'Package URI', type: 'string' },
              connectionString: { description: 'SQL Connection String', type: 'string' },
              dbType: { description: 'Database Type', type: 'string' },
              setParametersXmlFileUri: {
                description: 'URI of MSDeploy Parameters file. Must not be set if SetParameters is used.',
                type: 'string'
              },
              setParameters: {
                description: 'MSDeploy Parameters. Must not be set if SetParametersXmlFileUri is used.',
                type: 'object',
                additionalProperties: { type: 'string' }
              },
              skipAppData: {
                description: 'Controls whether the MSDeploy operation skips the App_Data directory.\\n' +
                  'If set to &lt;code&gt;true&lt;/code&gt;, the existing App_Data directory on the destination\\n' +
                  'will not be deleted, and any App_Data directory in the source will be ignored.\\n' +
                  'Setting is &lt;code&gt;false&lt;/code&gt; by default.',
                type: 'boolean'
              },
              appOffline: {
                description: 'Sets the AppOffline rule while the MSDeploy operation executes.\\n' +
                  'Setting is &lt;code&gt;false&lt;/code&gt; by default.',
                type: 'boolean'
              }
            }
          },
          'x-ms-identifiers': [ 'packageUri' ]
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

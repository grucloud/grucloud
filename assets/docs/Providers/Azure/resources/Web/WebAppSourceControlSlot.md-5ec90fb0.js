// docs/Providers/Azure/resources/Web/WebAppSourceControlSlot.md
var frontmatter = {
	"id": "WebAppSourceControlSlot",
	"title": "WebAppSourceControlSlot"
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
var contentHtml = `<h1 id="web-app-source-control-slot">WebAppSourceControlSlot</h1>
<p>Provides a <strong>WebAppSourceControlSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Source control configuration for an app.',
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
      description: 'SiteSourceControl resource specific properties',
      type: 'object',
      properties: {
        repoUrl: {
          description: 'Repository or source control URL.',
          type: 'string',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        branch: {
          description: 'Name of branch to use for deployment.',
          type: 'string',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isManualIntegration: {
          description: '<code>true</code> to limit to manual integration; <code>false</code> to enable continuous integration (which configures webhooks into online repos like GitHub).',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isGitHubAction: {
          description: '<code>true</code> if this is deployed via GitHub action.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        deploymentRollbackEnabled: {
          description: '<code>true</code> to enable deployment rollback; otherwise, <code>false</code>.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isMercurial: {
          description: '<code>true</code> for a Mercurial repository; <code>false</code> for a Git repository.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        gitHubActionConfiguration: {
          description: 'If GitHub Action is selected, than the associated configuration.',
          type: 'object',
          properties: {
            codeConfiguration: {
              description: 'GitHub Action code configuration.',
              type: 'object',
              properties: {
                runtimeStack: {
                  description: 'Runtime stack is used to determine the workflow file content for code base apps.',
                  type: 'string'
                },
                runtimeVersion: {
                  description: 'Runtime version is used to determine what build version to set in the workflow file.',
                  type: 'string'
                }
              }
            },
            containerConfiguration: {
              description: 'GitHub Action container configuration.',
              type: 'object',
              properties: {
                serverUrl: {
                  description: 'The server URL for the container registry where the build will be hosted.',
                  type: 'string'
                },
                imageName: {
                  description: 'The image name for the build.',
                  type: 'string'
                },
                username: {
                  description: 'The username used to upload the image to the container registry.',
                  type: 'string'
                },
                password: {
                  description: 'The password used to upload the image to the container registry.',
                  type: 'string',
                  'x-ms-secret': true
                }
              }
            },
            isLinux: {
              description: 'This will help determine the workflow configuration to select.',
              type: 'boolean'
            },
            generateWorkflowFile: {
              description: 'Workflow option to determine whether the workflow file should be generated and written to the repository.',
              type: 'boolean'
            }
          }
        }
      },
      'x-ms-client-flatten': true
    }
  }
}
" style="position: relative;">{
  description: 'Source control configuration for an app.',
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
      description: 'SiteSourceControl resource specific properties',
      type: 'object',
      properties: {
        repoUrl: {
          description: 'Repository or source control URL.',
          type: 'string',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        branch: {
          description: 'Name of branch to use for deployment.',
          type: 'string',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isManualIntegration: {
          description: '&lt;code&gt;true&lt;/code&gt; to limit to manual integration; &lt;code&gt;false&lt;/code&gt; to enable continuous integration (which configures webhooks into online repos like GitHub).',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isGitHubAction: {
          description: '&lt;code&gt;true&lt;/code&gt; if this is deployed via GitHub action.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        deploymentRollbackEnabled: {
          description: '&lt;code&gt;true&lt;/code&gt; to enable deployment rollback; otherwise, &lt;code&gt;false&lt;/code&gt;.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        isMercurial: {
          description: '&lt;code&gt;true&lt;/code&gt; for a Mercurial repository; &lt;code&gt;false&lt;/code&gt; for a Git repository.',
          type: 'boolean',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        gitHubActionConfiguration: {
          description: 'If GitHub Action is selected, than the associated configuration.',
          type: 'object',
          properties: {
            codeConfiguration: {
              description: 'GitHub Action code configuration.',
              type: 'object',
              properties: {
                runtimeStack: {
                  description: 'Runtime stack is used to determine the workflow file content for code base apps.',
                  type: 'string'
                },
                runtimeVersion: {
                  description: 'Runtime version is used to determine what build version to set in the workflow file.',
                  type: 'string'
                }
              }
            },
            containerConfiguration: {
              description: 'GitHub Action container configuration.',
              type: 'object',
              properties: {
                serverUrl: {
                  description: 'The server URL for the container registry where the build will be hosted.',
                  type: 'string'
                },
                imageName: {
                  description: 'The image name for the build.',
                  type: 'string'
                },
                username: {
                  description: 'The username used to upload the image to the container registry.',
                  type: 'string'
                },
                password: {
                  description: 'The password used to upload the image to the container registry.',
                  type: 'string',
                  'x-ms-secret': true
                }
              }
            },
            isLinux: {
              description: 'This will help determine the workflow configuration to select.',
              type: 'boolean'
            },
            generateWorkflowFile: {
              description: 'Workflow option to determine whether the workflow file should be generated and written to the repository.',
              type: 'boolean'
            }
          }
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

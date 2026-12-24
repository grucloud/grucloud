// docs/Providers/Azure/resources/Web/WebAppDiagnosticLogsConfigurationSlot.md
var frontmatter = {
	"id": "WebAppDiagnosticLogsConfigurationSlot",
	"title": "WebAppDiagnosticLogsConfigurationSlot"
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
var contentHtml = `<h1 id="web-app-diagnostic-logs-configuration-slot">WebAppDiagnosticLogsConfigurationSlot</h1>
<p>Provides a <strong>WebAppDiagnosticLogsConfigurationSlot</strong> from the <strong>Web</strong> group</p>
<h2 id="examples">Examples</h2>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Web/WebApp.md">WebApp</a></li>
<li><a href="../Web/WebAppSlot.md">WebAppSlot</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'Configuration of App Service site logs.',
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
      description: 'SiteLogsConfig resource specific properties',
      type: 'object',
      properties: {
        applicationLogs: {
          description: 'Application logs configuration.',
          type: 'object',
          properties: {
            fileSystem: {
              description: 'Application logs to file system configuration.',
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  default: 'Off',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                }
              }
            },
            azureTableStorage: {
              description: 'Application logs to azure table storage configuration.',
              required: [ 'sasUrl' ],
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                },
                sasUrl: {
                  description: 'SAS URL to an Azure table with add/query/delete permissions.',
                  type: 'string'
                }
              }
            },
            azureBlobStorage: {
              description: 'Application logs to blob storage configuration.',
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                },
                sasUrl: {
                  description: 'SAS url to a azure blob container with read/write/list/delete permissions.',
                  type: 'string'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove blobs older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                }
              }
            }
          }
        },
        httpLogs: {
          description: 'HTTP logs configuration.',
          type: 'object',
          properties: {
            fileSystem: {
              description: 'Http logs to file system configuration.',
              type: 'object',
              properties: {
                retentionInMb: {
                  format: 'int32',
                  description: 'Maximum size in megabytes that http log files can use.\\n' +
                    'When reached old log files will be removed to make space for new ones.\\n' +
                    'Value can range between 25 and 100.',
                  maximum: 100,
                  minimum: 25,
                  type: 'integer'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove files older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                },
                enabled: {
                  description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
                  type: 'boolean'
                }
              }
            },
            azureBlobStorage: {
              description: 'Http logs to azure blob storage configuration.',
              type: 'object',
              properties: {
                sasUrl: {
                  description: 'SAS url to a azure blob container with read/write/list/delete permissions.',
                  type: 'string'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove blobs older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                },
                enabled: {
                  description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
                  type: 'boolean'
                }
              }
            }
          }
        },
        failedRequestsTracing: {
          description: 'Failed requests tracing configuration.',
          type: 'object',
          properties: {
            enabled: {
              description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
              type: 'boolean'
            }
          }
        },
        detailedErrorMessages: {
          description: 'Detailed error messages configuration.',
          type: 'object',
          properties: {
            enabled: {
              description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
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
  description: 'Configuration of App Service site logs.',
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
      description: 'SiteLogsConfig resource specific properties',
      type: 'object',
      properties: {
        applicationLogs: {
          description: 'Application logs configuration.',
          type: 'object',
          properties: {
            fileSystem: {
              description: 'Application logs to file system configuration.',
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  default: 'Off',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                }
              }
            },
            azureTableStorage: {
              description: 'Application logs to azure table storage configuration.',
              required: [ 'sasUrl' ],
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                },
                sasUrl: {
                  description: 'SAS URL to an Azure table with add/query/delete permissions.',
                  type: 'string'
                }
              }
            },
            azureBlobStorage: {
              description: 'Application logs to blob storage configuration.',
              type: 'object',
              properties: {
                level: {
                  description: 'Log level.',
                  enum: [
                    'Off',
                    'Verbose',
                    'Information',
                    'Warning',
                    'Error'
                  ],
                  type: 'string',
                  'x-ms-enum': { name: 'LogLevel', modelAsString: false }
                },
                sasUrl: {
                  description: 'SAS url to a azure blob container with read/write/list/delete permissions.',
                  type: 'string'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove blobs older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                }
              }
            }
          }
        },
        httpLogs: {
          description: 'HTTP logs configuration.',
          type: 'object',
          properties: {
            fileSystem: {
              description: 'Http logs to file system configuration.',
              type: 'object',
              properties: {
                retentionInMb: {
                  format: 'int32',
                  description: 'Maximum size in megabytes that http log files can use.\\n' +
                    'When reached old log files will be removed to make space for new ones.\\n' +
                    'Value can range between 25 and 100.',
                  maximum: 100,
                  minimum: 25,
                  type: 'integer'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove files older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                },
                enabled: {
                  description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
                  type: 'boolean'
                }
              }
            },
            azureBlobStorage: {
              description: 'Http logs to azure blob storage configuration.',
              type: 'object',
              properties: {
                sasUrl: {
                  description: 'SAS url to a azure blob container with read/write/list/delete permissions.',
                  type: 'string'
                },
                retentionInDays: {
                  format: 'int32',
                  description: 'Retention in days.\\n' +
                    'Remove blobs older than X days.\\n' +
                    '0 or lower means no retention.',
                  type: 'integer'
                },
                enabled: {
                  description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
                  type: 'boolean'
                }
              }
            }
          }
        },
        failedRequestsTracing: {
          description: 'Failed requests tracing configuration.',
          type: 'object',
          properties: {
            enabled: {
              description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
              type: 'boolean'
            }
          }
        },
        detailedErrorMessages: {
          description: 'Detailed error messages configuration.',
          type: 'object',
          properties: {
            enabled: {
              description: 'True if configuration is enabled, false if it is disabled and null if configuration is not set.',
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

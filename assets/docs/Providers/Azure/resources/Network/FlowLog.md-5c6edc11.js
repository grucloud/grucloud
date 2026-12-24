// docs/Providers/Azure/resources/Network/FlowLog.md
var frontmatter = {
	"id": "FlowLog",
	"title": "FlowLog"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update flow log",
			"id": "create-or-update-flow-log",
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
var contentHtml = `<h1 id="flow-log">FlowLog</h1>
<p>Provides a <strong>FlowLog</strong> from the <strong>Network</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-flow-log">Create or update flow log</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlowLog&quot;,
    group: &quot;Network&quot;,
    name: &quot;myFlowLog&quot;,
    properties: () => ({
      location: &quot;centraluseuap&quot;,
      properties: {
        targetResourceId:
          &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/networkSecurityGroups/desmondcentral-nsg&quot;,
        storageId:
          &quot;/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Storage/storageAccounts/nwtest1mgvbfmqsigdxe&quot;,
        enabled: true,
        format: { type: &quot;JSON&quot;, version: 1 },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      workspace: &quot;myWorkspace&quot;,
      networkWatcher: &quot;myNetworkWatcher&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlowLog"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Network"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFlowLog"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"centraluseuap"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">targetResourceId</span>:
          <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Network/networkSecurityGroups/desmondcentral-nsg"</span>,
        <span class="hljs-attr">storageId</span>:
          <span class="hljs-string">"/subscriptions/subid/resourceGroups/rg1/providers/Microsoft.Storage/storageAccounts/nwtest1mgvbfmqsigdxe"</span>,
        <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">format</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"JSON"</span>, <span class="hljs-attr">version</span>: <span class="hljs-number">1</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">workspace</span>: <span class="hljs-string">"myWorkspace"</span>,
      <span class="hljs-attr">networkWatcher</span>: <span class="hljs-string">"myNetworkWatcher"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/Workspace.md">Workspace</a></li>
<li><a href="../Network/NetworkWatcher.md">NetworkWatcher</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the flow log.',
      required: [ 'targetResourceId', 'storageId' ],
      properties: {
        targetResourceId: {
          description: 'ID of network security group to which flow log will be applied.',
          type: 'string'
        },
        targetResourceGuid: {
          readOnly: true,
          description: 'Guid of network security group to which flow log will be applied.',
          type: 'string'
        },
        storageId: {
          description: 'ID of the storage account which is used to store the flow log.',
          type: 'string'
        },
        enabled: {
          description: 'Flag to enable/disable flow logging.',
          type: 'boolean'
        },
        retentionPolicy: {
          description: 'Parameters that define the retention policy for flow log.',
          properties: {
            days: {
              description: 'Number of days to retain flow log records.',
              type: 'integer',
              format: 'int32',
              default: 0
            },
            enabled: {
              description: 'Flag to enable/disable retention.',
              type: 'boolean',
              default: false
            }
          }
        },
        format: {
          description: 'Parameters that define the flow log format.',
          properties: {
            type: {
              type: 'string',
              description: 'The file type of flow log.',
              enum: [ 'JSON' ],
              'x-ms-enum': { name: 'FlowLogFormatType', modelAsString: true }
            },
            version: {
              description: 'The version (revision) of the flow log.',
              type: 'integer',
              format: 'int32',
              default: 0
            }
          }
        },
        flowAnalyticsConfiguration: {
          description: 'Parameters that define the configuration of traffic analytics.',
          properties: {
            networkWatcherFlowAnalyticsConfiguration: {
              description: 'Parameters that define the configuration of traffic analytics.',
              properties: {
                enabled: {
                  description: 'Flag to enable/disable traffic analytics.',
                  type: 'boolean'
                },
                workspaceId: {
                  description: 'The resource guid of the attached workspace.',
                  type: 'string'
                },
                workspaceRegion: {
                  description: 'The location of the attached workspace.',
                  type: 'string'
                },
                workspaceResourceId: {
                  description: 'Resource Id of the attached workspace.',
                  type: 'string'
                },
                trafficAnalyticsInterval: {
                  description: 'The interval in minutes which would decide how frequently TA service should do flow analytics.',
                  type: 'integer',
                  format: 'int32'
                }
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the flow log.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'A flow log resource.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the flow log.',
      required: [ 'targetResourceId', 'storageId' ],
      properties: {
        targetResourceId: {
          description: 'ID of network security group to which flow log will be applied.',
          type: 'string'
        },
        targetResourceGuid: {
          readOnly: true,
          description: 'Guid of network security group to which flow log will be applied.',
          type: 'string'
        },
        storageId: {
          description: 'ID of the storage account which is used to store the flow log.',
          type: 'string'
        },
        enabled: {
          description: 'Flag to enable/disable flow logging.',
          type: 'boolean'
        },
        retentionPolicy: {
          description: 'Parameters that define the retention policy for flow log.',
          properties: {
            days: {
              description: 'Number of days to retain flow log records.',
              type: 'integer',
              format: 'int32',
              default: 0
            },
            enabled: {
              description: 'Flag to enable/disable retention.',
              type: 'boolean',
              default: false
            }
          }
        },
        format: {
          description: 'Parameters that define the flow log format.',
          properties: {
            type: {
              type: 'string',
              description: 'The file type of flow log.',
              enum: [ 'JSON' ],
              'x-ms-enum': { name: 'FlowLogFormatType', modelAsString: true }
            },
            version: {
              description: 'The version (revision) of the flow log.',
              type: 'integer',
              format: 'int32',
              default: 0
            }
          }
        },
        flowAnalyticsConfiguration: {
          description: 'Parameters that define the configuration of traffic analytics.',
          properties: {
            networkWatcherFlowAnalyticsConfiguration: {
              description: 'Parameters that define the configuration of traffic analytics.',
              properties: {
                enabled: {
                  description: 'Flag to enable/disable traffic analytics.',
                  type: 'boolean'
                },
                workspaceId: {
                  description: 'The resource guid of the attached workspace.',
                  type: 'string'
                },
                workspaceRegion: {
                  description: 'The location of the attached workspace.',
                  type: 'string'
                },
                workspaceResourceId: {
                  description: 'Resource Id of the attached workspace.',
                  type: 'string'
                },
                trafficAnalyticsInterval: {
                  description: 'The interval in minutes which would decide how frequently TA service should do flow analytics.',
                  type: 'integer',
                  format: 'int32'
                }
              }
            }
          }
        },
        provisioningState: {
          readOnly: true,
          description: 'The provisioning state of the flow log.',
          type: 'string',
          enum: [ 'Succeeded', 'Updating', 'Deleting', 'Failed' ],
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        }
      }
    },
    etag: {
      readOnly: true,
      type: 'string',
      description: 'A unique read-only string that changes whenever the resource is updated.'
    }
  },
  allOf: [
    {
      properties: {
        id: { type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type.'
        },
        location: { type: 'string', description: 'Resource location.' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags.'
        }
      },
      description: 'Common resource representation.',
      'x-ms-azure-resource': true
    }
  ],
  description: 'A flow log resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/network/resource-manager/Microsoft.Network/stable/2022-01-01/networkWatcher.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/OperationalInsights/Workspace.md
var frontmatter = {
	"id": "Workspace",
	"title": "Workspace"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "WorkspacesCreate",
			"id": "workspaces-create",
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
var contentHtml = `<h1 id="workspace">Workspace</h1>
<p>Provides a <strong>Workspace</strong> from the <strong>OperationalInsights</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="workspaces-create">WorkspacesCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Workspace&quot;,
    group: &quot;OperationalInsights&quot;,
    name: &quot;myWorkspace&quot;,
    properties: () => ({
      properties: { sku: { name: &quot;PerGB2018&quot; }, retentionInDays: 30 },
      location: &quot;australiasoutheast&quot;,
      tags: { tag1: &quot;val1&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      cluster: &quot;myCluster&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Workspace"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"OperationalInsights"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myWorkspace"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"PerGB2018"</span> }, <span class="hljs-attr">retentionInDays</span>: <span class="hljs-number">30</span> },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"australiasoutheast"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">tag1</span>: <span class="hljs-string">"val1"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">cluster</span>: <span class="hljs-string">"myCluster"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../OperationalInsights/Cluster.md">Cluster</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Workspace properties.',
      properties: {
        provisioningState: {
          type: 'string',
          description: 'The provisioning state of the workspace.',
          enum: [
            'Creating',
            'Succeeded',
            'Failed',
            'Canceled',
            'Deleting',
            'ProvisioningAccount',
            'Updating'
          ],
          'x-ms-enum': { name: 'WorkspaceEntityStatus', modelAsString: true }
        },
        customerId: {
          type: 'string',
          description: 'This is a read-only property. Represents the ID associated with the workspace.',
          readOnly: true
        },
        sku: {
          description: 'The SKU of the workspace.',
          properties: {
            name: {
              type: 'string',
              description: 'The name of the SKU.',
              enum: [
                'Free',
                'Standard',
                'Premium',
                'PerNode',
                'PerGB2018',
                'Standalone',
                'CapacityReservation',
                'LACluster'
              ],
              'x-ms-enum': { name: 'WorkspaceSkuNameEnum', modelAsString: true }
            },
            capacityReservationLevel: {
              type: 'integer',
              format: 'int32',
              description: 'The capacity reservation level in GB for this workspace, when CapacityReservation sku is selected.',
              enum: [
                 100,  200,  300,
                 400,  500, 1000,
                2000, 5000
              ],
              'x-ms-enum': { name: 'CapacityReservationLevel' }
            },
            lastSkuUpdate: {
              type: 'string',
              description: 'The last time when the sku was updated.',
              readOnly: true
            }
          },
          required: [ 'name' ]
        },
        retentionInDays: {
          type: 'integer',
          format: 'int32',
          'x-nullable': true,
          description: 'The workspace data retention in days. Allowed values are per pricing plan. See pricing tiers documentation for details.'
        },
        workspaceCapping: {
          description: 'The daily volume cap for ingestion.',
          properties: {
            dailyQuotaGb: {
              type: 'number',
              format: 'double',
              description: 'The workspace daily quota for ingestion.'
            },
            quotaNextResetTime: {
              type: 'string',
              description: 'The time when the quota will be rest.',
              readOnly: true
            },
            dataIngestionStatus: {
              type: 'string',
              readOnly: true,
              description: 'The status of data ingestion for this workspace.',
              enum: [
                'RespectQuota',
                'ForceOn',
                'ForceOff',
                'OverQuota',
                'SubscriptionSuspended',
                'ApproachingQuota'
              ],
              'x-ms-enum': {
                name: 'DataIngestionStatus',
                modelAsString: true,
                values: [
                  {
                    value: 'RespectQuota',
                    description: 'Ingestion enabled following daily cap quota reset, or subscription enablement.'
                  },
                  {
                    value: 'ForceOn',
                    description: 'Ingestion started following service setting change.'
                  },
                  {
                    value: 'ForceOff',
                    description: 'Ingestion stopped following service setting change.'
                  },
                  {
                    value: 'OverQuota',
                    description: 'Reached daily cap quota, ingestion stopped.'
                  },
                  {
                    value: 'SubscriptionSuspended',
                    description: 'Ingestion stopped following suspended subscription.'
                  },
                  {
                    value: 'ApproachingQuota',
                    description: '80% of daily cap quota reached.'
                  }
                ]
              }
            }
          }
        },
        createdDate: {
          type: 'string',
          description: 'Workspace creation date.',
          readOnly: true
        },
        modifiedDate: {
          type: 'string',
          description: 'Workspace modification date.',
          readOnly: true
        },
        publicNetworkAccessForIngestion: {
          description: 'The network access type for accessing Log Analytics ingestion.',
          type: 'string',
          default: 'Enabled',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccessType',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'Enables connectivity to Log Analytics through public DNS.'
              },
              {
                value: 'Disabled',
                description: 'Disables public connectivity to Log Analytics through public DNS.'
              }
            ]
          }
        },
        publicNetworkAccessForQuery: {
          description: 'The network access type for accessing Log Analytics query.',
          type: 'string',
          default: 'Enabled',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccessType',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'Enables connectivity to Log Analytics through public DNS.'
              },
              {
                value: 'Disabled',
                description: 'Disables public connectivity to Log Analytics through public DNS.'
              }
            ]
          }
        },
        forceCmkForQuery: {
          type: 'boolean',
          description: 'Indicates whether customer managed storage is mandatory for query management.'
        },
        privateLinkScopedResources: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              resourceId: {
                type: 'string',
                description: 'The full resource Id of the private link scope resource.'
              },
              scopeId: {
                type: 'string',
                description: 'The private link scope unique Identifier.'
              }
            },
            description: 'The private link scope resource reference.'
          },
          description: 'List of linked private link scope resources.'
        },
        features: {
          description: 'Workspace features.',
          properties: {
            enableDataExport: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that indicate if data should be exported.'
            },
            immediatePurgeDataOn30Days: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that describes if we want to remove the data after 30 days.'
            },
            enableLogAccessUsingOnlyResourcePermissions: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that indicate which permission to use - resource or workspace or both.'
            },
            clusterResourceId: {
              type: 'string',
              'x-nullable': true,
              description: 'Dedicated LA cluster resourceId that is linked to the workspaces.'
            },
            disableLocalAuth: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Disable Non-AAD based Auth.'
            }
          },
          additionalProperties: true
        }
      }
    },
    etag: { type: 'string', description: 'The etag of the workspace.' }
  },
  allOf: [
    {
      title: 'Tracked Resource',
      description: &quot;The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'&quot;,
      type: 'object',
      properties: {
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ],
          description: 'Resource tags.'
        },
        location: {
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ],
          description: 'The geo-location where the resource lives'
        }
      },
      required: [ 'location' ],
      allOf: [
        {
          title: 'Resource',
          description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
          type: 'object',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
            },
            name: {
              readOnly: true,
              type: 'string',
              description: 'The name of the resource'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'The type of the resource. E.g. &quot;Microsoft.Compute/virtualMachines&quot; or &quot;Microsoft.Storage/storageAccounts&quot;'
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'The top level Workspace resource container.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Workspace properties.',
      properties: {
        provisioningState: {
          type: 'string',
          description: 'The provisioning state of the workspace.',
          enum: [
            'Creating',
            'Succeeded',
            'Failed',
            'Canceled',
            'Deleting',
            'ProvisioningAccount',
            'Updating'
          ],
          'x-ms-enum': { name: 'WorkspaceEntityStatus', modelAsString: true }
        },
        customerId: {
          type: 'string',
          description: 'This is a read-only property. Represents the ID associated with the workspace.',
          readOnly: true
        },
        sku: {
          description: 'The SKU of the workspace.',
          properties: {
            name: {
              type: 'string',
              description: 'The name of the SKU.',
              enum: [
                'Free',
                'Standard',
                'Premium',
                'PerNode',
                'PerGB2018',
                'Standalone',
                'CapacityReservation',
                'LACluster'
              ],
              'x-ms-enum': { name: 'WorkspaceSkuNameEnum', modelAsString: true }
            },
            capacityReservationLevel: {
              type: 'integer',
              format: 'int32',
              description: 'The capacity reservation level in GB for this workspace, when CapacityReservation sku is selected.',
              enum: [
                 100,  200,  300,
                 400,  500, 1000,
                2000, 5000
              ],
              'x-ms-enum': { name: 'CapacityReservationLevel' }
            },
            lastSkuUpdate: {
              type: 'string',
              description: 'The last time when the sku was updated.',
              readOnly: true
            }
          },
          required: [ 'name' ]
        },
        retentionInDays: {
          type: 'integer',
          format: 'int32',
          'x-nullable': true,
          description: 'The workspace data retention in days. Allowed values are per pricing plan. See pricing tiers documentation for details.'
        },
        workspaceCapping: {
          description: 'The daily volume cap for ingestion.',
          properties: {
            dailyQuotaGb: {
              type: 'number',
              format: 'double',
              description: 'The workspace daily quota for ingestion.'
            },
            quotaNextResetTime: {
              type: 'string',
              description: 'The time when the quota will be rest.',
              readOnly: true
            },
            dataIngestionStatus: {
              type: 'string',
              readOnly: true,
              description: 'The status of data ingestion for this workspace.',
              enum: [
                'RespectQuota',
                'ForceOn',
                'ForceOff',
                'OverQuota',
                'SubscriptionSuspended',
                'ApproachingQuota'
              ],
              'x-ms-enum': {
                name: 'DataIngestionStatus',
                modelAsString: true,
                values: [
                  {
                    value: 'RespectQuota',
                    description: 'Ingestion enabled following daily cap quota reset, or subscription enablement.'
                  },
                  {
                    value: 'ForceOn',
                    description: 'Ingestion started following service setting change.'
                  },
                  {
                    value: 'ForceOff',
                    description: 'Ingestion stopped following service setting change.'
                  },
                  {
                    value: 'OverQuota',
                    description: 'Reached daily cap quota, ingestion stopped.'
                  },
                  {
                    value: 'SubscriptionSuspended',
                    description: 'Ingestion stopped following suspended subscription.'
                  },
                  {
                    value: 'ApproachingQuota',
                    description: '80% of daily cap quota reached.'
                  }
                ]
              }
            }
          }
        },
        createdDate: {
          type: 'string',
          description: 'Workspace creation date.',
          readOnly: true
        },
        modifiedDate: {
          type: 'string',
          description: 'Workspace modification date.',
          readOnly: true
        },
        publicNetworkAccessForIngestion: {
          description: 'The network access type for accessing Log Analytics ingestion.',
          type: 'string',
          default: 'Enabled',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccessType',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'Enables connectivity to Log Analytics through public DNS.'
              },
              {
                value: 'Disabled',
                description: 'Disables public connectivity to Log Analytics through public DNS.'
              }
            ]
          }
        },
        publicNetworkAccessForQuery: {
          description: 'The network access type for accessing Log Analytics query.',
          type: 'string',
          default: 'Enabled',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccessType',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'Enables connectivity to Log Analytics through public DNS.'
              },
              {
                value: 'Disabled',
                description: 'Disables public connectivity to Log Analytics through public DNS.'
              }
            ]
          }
        },
        forceCmkForQuery: {
          type: 'boolean',
          description: 'Indicates whether customer managed storage is mandatory for query management.'
        },
        privateLinkScopedResources: {
          readOnly: true,
          type: 'array',
          items: {
            properties: {
              resourceId: {
                type: 'string',
                description: 'The full resource Id of the private link scope resource.'
              },
              scopeId: {
                type: 'string',
                description: 'The private link scope unique Identifier.'
              }
            },
            description: 'The private link scope resource reference.'
          },
          description: 'List of linked private link scope resources.'
        },
        features: {
          description: 'Workspace features.',
          properties: {
            enableDataExport: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that indicate if data should be exported.'
            },
            immediatePurgeDataOn30Days: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that describes if we want to remove the data after 30 days.'
            },
            enableLogAccessUsingOnlyResourcePermissions: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Flag that indicate which permission to use - resource or workspace or both.'
            },
            clusterResourceId: {
              type: 'string',
              'x-nullable': true,
              description: 'Dedicated LA cluster resourceId that is linked to the workspaces.'
            },
            disableLocalAuth: {
              type: 'boolean',
              'x-nullable': true,
              description: 'Disable Non-AAD based Auth.'
            }
          },
          additionalProperties: true
        }
      }
    },
    etag: { type: 'string', description: 'The etag of the workspace.' }
  },
  allOf: [
    {
      title: 'Tracked Resource',
      description: "The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'",
      type: 'object',
      properties: {
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          'x-ms-mutability': [ 'read', 'create', 'update' ],
          description: 'Resource tags.'
        },
        location: {
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ],
          description: 'The geo-location where the resource lives'
        }
      },
      required: [ 'location' ],
      allOf: [
        {
          title: 'Resource',
          description: 'Common fields that are returned in the response for all Azure Resource Manager resources',
          type: 'object',
          properties: {
            id: {
              readOnly: true,
              type: 'string',
              description: 'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'
            },
            name: {
              readOnly: true,
              type: 'string',
              description: 'The name of the resource'
            },
            type: {
              readOnly: true,
              type: 'string',
              description: 'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'
            }
          },
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'The top level Workspace resource container.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/operationalinsights/resource-manager/Microsoft.OperationalInsights/stable/2021-06-01/Workspaces.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

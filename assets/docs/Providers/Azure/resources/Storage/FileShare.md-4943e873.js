// docs/Providers/Azure/resources/Storage/FileShare.md
var frontmatter = {
	"id": "FileShare",
	"title": "FileShare"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "PutShares",
				"id": "put-shares",
				"level": 3,
				"children": []
			},
			{
				"value": "Create NFS Shares",
				"id": "create-nfs-shares",
				"level": 3,
				"children": []
			},
			{
				"value": "PutShares with Access Tier",
				"id": "put-shares-with-access-tier",
				"level": 3,
				"children": []
			}
		]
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
var contentHtml = `<h1 id="file-share">FileShare</h1>
<p>Provides a <strong>FileShare</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-shares">PutShares</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileShare&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileShare&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileShare"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileShare"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-nfs-shares">Create NFS Shares</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileShare&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileShare&quot;,
    properties: () => ({ properties: { enabledProtocols: &quot;NFS&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileShare"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileShare"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">enabledProtocols</span>: <span class="hljs-string">"NFS"</span> } }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="put-shares-with-access-tier">PutShares with Access Tier</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileShare&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileShare&quot;,
    properties: () => ({ properties: { accessTier: &quot;Hot&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileShare"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileShare"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">properties</span>: { <span class="hljs-attr">accessTier</span>: <span class="hljs-string">"Hot"</span> } }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'FileShareProperties',
      description: 'Properties of the file share.',
      properties: {
        lastModifiedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Returns the date and time the share was last modified.'
        },
        metadata: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'A name-value pair to associate with the share as metadata.'
        },
        shareQuota: {
          type: 'integer',
          minimum: 1,
          maximum: 102400,
          description: 'The maximum size of the share, in gigabytes. Must be greater than 0, and less than or equal to 5TB (5120). For Large File Shares, the maximum size is 102400.'
        },
        enabledProtocols: {
          type: 'string',
          enum: [ 'SMB', 'NFS' ],
          'x-ms-enum': { name: 'EnabledProtocols', modelAsString: true },
          description: 'The authentication protocol that is used for the file share. Can only be specified when creating a share.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        rootSquash: {
          type: 'string',
          enum: [ 'NoRootSquash', 'RootSquash', 'AllSquash' ],
          'x-ms-enum': { name: 'RootSquashType', modelAsString: true },
          description: 'The property is for NFS share only. The default is NoRootSquash.'
        },
        version: {
          type: 'string',
          readOnly: true,
          description: 'The version of the share.'
        },
        deleted: {
          type: 'boolean',
          readOnly: true,
          description: 'Indicates whether the share was deleted.'
        },
        deletedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'The deleted time if the share was deleted.'
        },
        remainingRetentionDays: {
          type: 'integer',
          readOnly: true,
          description: 'Remaining retention days for share that was soft deleted.'
        },
        accessTier: {
          type: 'string',
          enum: [ 'TransactionOptimized', 'Hot', 'Cool', 'Premium' ],
          'x-ms-enum': { name: 'ShareAccessTier', modelAsString: true },
          description: 'Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium.'
        },
        accessTierChangeTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Indicates the last modification time for share access tier.'
        },
        accessTierStatus: {
          type: 'string',
          readOnly: true,
          description: 'Indicates if there is a pending transition for access tier.'
        },
        shareUsageBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The approximate size of the data stored on the share. Note that this value may not include all recently created or recently resized files.'
        },
        leaseStatus: {
          type: 'string',
          readOnly: true,
          enum: [ 'Locked', 'Unlocked' ],
          'x-ms-enum': { name: 'LeaseStatus', modelAsString: true },
          description: 'The lease status of the share.'
        },
        leaseState: {
          type: 'string',
          readOnly: true,
          enum: [ 'Available', 'Leased', 'Expired', 'Breaking', 'Broken' ],
          'x-ms-enum': { name: 'LeaseState', modelAsString: true },
          description: 'Lease state of the share.'
        },
        leaseDuration: {
          type: 'string',
          readOnly: true,
          enum: [ 'Infinite', 'Fixed' ],
          'x-ms-enum': { name: 'LeaseDuration', modelAsString: true },
          description: 'Specifies whether the lease on a share is of infinite or fixed duration, only when the share is leased.'
        },
        signedIdentifiers: {
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'An unique identifier of the stored access policy.'
              },
              accessPolicy: {
                description: 'Access policy',
                properties: {
                  startTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Start time of the access policy'
                  },
                  expiryTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Expiry time of the access policy'
                  },
                  permission: {
                    type: 'string',
                    description: 'List of abbreviated permissions.'
                  }
                }
              }
            }
          },
          description: 'List of stored access policies specified on the share.'
        },
        snapshotTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Creation time of share snapshot returned in the response of list shares with expand param &quot;snapshots&quot;.'
        }
      }
    }
  },
  allOf: [
    {
      'x-ms-client-name': 'AzureEntityResource',
      title: 'Entity Resource',
      description: 'The resource model definition for an Azure Resource Manager resource with an etag.',
      type: 'object',
      properties: {
        etag: {
          type: 'string',
          readOnly: true,
          description: 'Resource Etag.'
        }
      },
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
  description: 'Properties of the file share, including Id, resource name, resource type, Etag.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'FileShareProperties',
      description: 'Properties of the file share.',
      properties: {
        lastModifiedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Returns the date and time the share was last modified.'
        },
        metadata: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'A name-value pair to associate with the share as metadata.'
        },
        shareQuota: {
          type: 'integer',
          minimum: 1,
          maximum: 102400,
          description: 'The maximum size of the share, in gigabytes. Must be greater than 0, and less than or equal to 5TB (5120). For Large File Shares, the maximum size is 102400.'
        },
        enabledProtocols: {
          type: 'string',
          enum: [ 'SMB', 'NFS' ],
          'x-ms-enum': { name: 'EnabledProtocols', modelAsString: true },
          description: 'The authentication protocol that is used for the file share. Can only be specified when creating a share.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        rootSquash: {
          type: 'string',
          enum: [ 'NoRootSquash', 'RootSquash', 'AllSquash' ],
          'x-ms-enum': { name: 'RootSquashType', modelAsString: true },
          description: 'The property is for NFS share only. The default is NoRootSquash.'
        },
        version: {
          type: 'string',
          readOnly: true,
          description: 'The version of the share.'
        },
        deleted: {
          type: 'boolean',
          readOnly: true,
          description: 'Indicates whether the share was deleted.'
        },
        deletedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'The deleted time if the share was deleted.'
        },
        remainingRetentionDays: {
          type: 'integer',
          readOnly: true,
          description: 'Remaining retention days for share that was soft deleted.'
        },
        accessTier: {
          type: 'string',
          enum: [ 'TransactionOptimized', 'Hot', 'Cool', 'Premium' ],
          'x-ms-enum': { name: 'ShareAccessTier', modelAsString: true },
          description: 'Access tier for specific share. GpV2 account can choose between TransactionOptimized (default), Hot, and Cool. FileStorage account can choose Premium.'
        },
        accessTierChangeTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Indicates the last modification time for share access tier.'
        },
        accessTierStatus: {
          type: 'string',
          readOnly: true,
          description: 'Indicates if there is a pending transition for access tier.'
        },
        shareUsageBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The approximate size of the data stored on the share. Note that this value may not include all recently created or recently resized files.'
        },
        leaseStatus: {
          type: 'string',
          readOnly: true,
          enum: [ 'Locked', 'Unlocked' ],
          'x-ms-enum': { name: 'LeaseStatus', modelAsString: true },
          description: 'The lease status of the share.'
        },
        leaseState: {
          type: 'string',
          readOnly: true,
          enum: [ 'Available', 'Leased', 'Expired', 'Breaking', 'Broken' ],
          'x-ms-enum': { name: 'LeaseState', modelAsString: true },
          description: 'Lease state of the share.'
        },
        leaseDuration: {
          type: 'string',
          readOnly: true,
          enum: [ 'Infinite', 'Fixed' ],
          'x-ms-enum': { name: 'LeaseDuration', modelAsString: true },
          description: 'Specifies whether the lease on a share is of infinite or fixed duration, only when the share is leased.'
        },
        signedIdentifiers: {
          type: 'array',
          items: {
            properties: {
              id: {
                type: 'string',
                description: 'An unique identifier of the stored access policy.'
              },
              accessPolicy: {
                description: 'Access policy',
                properties: {
                  startTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Start time of the access policy'
                  },
                  expiryTime: {
                    type: 'string',
                    format: 'date-time',
                    description: 'Expiry time of the access policy'
                  },
                  permission: {
                    type: 'string',
                    description: 'List of abbreviated permissions.'
                  }
                }
              }
            }
          },
          description: 'List of stored access policies specified on the share.'
        },
        snapshotTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Creation time of share snapshot returned in the response of list shares with expand param "snapshots".'
        }
      }
    }
  },
  allOf: [
    {
      'x-ms-client-name': 'AzureEntityResource',
      title: 'Entity Resource',
      description: 'The resource model definition for an Azure Resource Manager resource with an etag.',
      type: 'object',
      properties: {
        etag: {
          type: 'string',
          readOnly: true,
          description: 'Resource Etag.'
        }
      },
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
  description: 'Properties of the file share, including Id, resource name, resource type, Etag.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/file.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

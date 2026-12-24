// docs/Providers/Azure/resources/Storage/BlobContainer.md
var frontmatter = {
	"id": "BlobContainer",
	"title": "BlobContainer"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "PutContainers",
				"id": "put-containers",
				"level": 3,
				"children": []
			},
			{
				"value": "PutContainerWithDefaultEncryptionScope",
				"id": "put-container-with-default-encryption-scope",
				"level": 3,
				"children": []
			},
			{
				"value": "PutContainerWithObjectLevelWorm",
				"id": "put-container-with-object-level-worm",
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
var contentHtml = `<h1 id="blob-container">BlobContainer</h1>
<p>Provides a <strong>BlobContainer</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-containers">PutContainers</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobContainer&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobContainer&quot;,
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobContainer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobContainer"</span>,
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="put-container-with-default-encryption-scope">PutContainerWithDefaultEncryptionScope</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobContainer&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobContainer&quot;,
    properties: () => ({
      properties: {
        defaultEncryptionScope: &quot;encryptionscope185&quot;,
        denyEncryptionScopeOverride: true,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobContainer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobContainer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">defaultEncryptionScope</span>: <span class="hljs-string">"encryptionscope185"</span>,
        <span class="hljs-attr">denyEncryptionScopeOverride</span>: <span class="hljs-literal">true</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="put-container-with-object-level-worm">PutContainerWithObjectLevelWorm</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobContainer&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobContainer&quot;,
    properties: () => ({
      properties: { immutableStorageWithVersioning: { enabled: true } },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      account: &quot;myStorageAccount&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobContainer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobContainer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">immutableStorageWithVersioning</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span> } },
    }),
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
      'x-ms-client-name': 'ContainerProperties',
      description: 'Properties of the blob container.',
      properties: {
        version: {
          type: 'string',
          readOnly: true,
          description: 'The version of the deleted blob container.'
        },
        deleted: {
          type: 'boolean',
          readOnly: true,
          description: 'Indicates whether the blob container was deleted.'
        },
        deletedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Blob container deletion time.'
        },
        remainingRetentionDays: {
          type: 'integer',
          readOnly: true,
          description: 'Remaining retention days for soft deleted blob container.'
        },
        defaultEncryptionScope: {
          type: 'string',
          description: 'Default the container to use specified encryption scope for all writes.'
        },
        denyEncryptionScopeOverride: {
          type: 'boolean',
          description: 'Block override of encryption scope from the container default.'
        },
        publicAccess: {
          type: 'string',
          enum: [ 'Container', 'Blob', 'None' ],
          'x-ms-enum': { name: 'PublicAccess', modelAsString: false },
          description: 'Specifies whether data in the container may be accessed publicly and the level of access.'
        },
        lastModifiedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Returns the date and time the container was last modified.'
        },
        leaseStatus: {
          type: 'string',
          readOnly: true,
          enum: [ 'Locked', 'Unlocked' ],
          'x-ms-enum': { name: 'LeaseStatus', modelAsString: true },
          description: 'The lease status of the container.'
        },
        leaseState: {
          type: 'string',
          readOnly: true,
          enum: [ 'Available', 'Leased', 'Expired', 'Breaking', 'Broken' ],
          'x-ms-enum': { name: 'LeaseState', modelAsString: true },
          description: 'Lease state of the container.'
        },
        leaseDuration: {
          type: 'string',
          readOnly: true,
          enum: [ 'Infinite', 'Fixed' ],
          'x-ms-enum': { name: 'LeaseDuration', modelAsString: true },
          description: 'Specifies whether the lease on a container is of infinite or fixed duration, only when the container is leased.'
        },
        metadata: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'A name-value pair to associate with the container as metadata.'
        },
        immutabilityPolicy: {
          readOnly: true,
          'x-ms-client-name': 'ImmutabilityPolicy',
          description: 'The ImmutabilityPolicy property of the container.',
          properties: {
            properties: {
              'x-ms-client-flatten': true,
              description: 'The properties of an ImmutabilityPolicy of a blob container.',
              properties: {
                immutabilityPeriodSinceCreationInDays: {
                  type: 'integer',
                  description: 'The immutability period for the blobs in the container since the policy creation, in days.'
                },
                state: {
                  type: 'string',
                  readOnly: true,
                  enum: [ 'Locked', 'Unlocked' ],
                  'x-ms-enum': {
                    name: 'ImmutabilityPolicyState',
                    modelAsString: true
                  },
                  description: 'The ImmutabilityPolicy state of a blob container, possible values include: Locked and Unlocked.'
                },
                allowProtectedAppendWrites: {
                  type: 'boolean',
                  description: 'This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.'
                },
                allowProtectedAppendWritesAll: {
                  type: 'boolean',
                  description: &quot;This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive.&quot;
                }
              }
            },
            etag: {
              type: 'string',
              readOnly: true,
              description: 'ImmutabilityPolicy Etag.'
            },
            updateHistory: {
              type: 'array',
              readOnly: true,
              items: {
                properties: {
                  update: {
                    type: 'string',
                    readOnly: true,
                    enum: [ 'put', 'lock', 'extend' ],
                    'x-ms-enum': {
                      name: 'ImmutabilityPolicyUpdateType',
                      modelAsString: true
                    },
                    description: 'The ImmutabilityPolicy update type of a blob container, possible values include: put, lock and extend.'
                  },
                  immutabilityPeriodSinceCreationInDays: {
                    type: 'integer',
                    readOnly: true,
                    description: 'The immutability period for the blobs in the container since the policy creation, in days.'
                  },
                  timestamp: {
                    type: 'string',
                    format: 'date-time',
                    readOnly: true,
                    description: 'Returns the date and time the ImmutabilityPolicy was updated.'
                  },
                  objectIdentifier: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Object ID of the user who updated the ImmutabilityPolicy.'
                  },
                  tenantId: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Tenant ID that issued the token for the user who updated the ImmutabilityPolicy.'
                  },
                  upn: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the User Principal Name of the user who updated the ImmutabilityPolicy.'
                  },
                  allowProtectedAppendWrites: {
                    type: 'boolean',
                    description: 'This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.'
                  },
                  allowProtectedAppendWritesAll: {
                    type: 'boolean',
                    description: &quot;This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive.&quot;
                  }
                },
                description: 'An update history of the ImmutabilityPolicy of a blob container.'
              },
              description: 'The ImmutabilityPolicy update history of the blob container.'
            }
          }
        },
        legalHold: {
          readOnly: true,
          description: 'The LegalHold property of the container.',
          properties: {
            hasLegalHold: {
              type: 'boolean',
              readOnly: true,
              description: 'The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.'
            },
            tags: {
              type: 'array',
              items: {
                properties: {
                  tag: {
                    type: 'string',
                    readOnly: true,
                    description: 'The tag value.'
                  },
                  timestamp: {
                    type: 'string',
                    format: 'date-time',
                    readOnly: true,
                    description: 'Returns the date and time the tag was added.'
                  },
                  objectIdentifier: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Object ID of the user who added the tag.'
                  },
                  tenantId: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Tenant ID that issued the token for the user who added the tag.'
                  },
                  upn: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the User Principal Name of the user who added the tag.'
                  }
                },
                description: 'A tag of the LegalHold of a blob container.'
              },
              description: 'The list of LegalHold tags of a blob container.'
            },
            protectedAppendWritesHistory: {
              type: 'object',
              description: 'Protected append blob writes history.',
              properties: {
                allowProtectedAppendWritesAll: {
                  type: 'boolean',
                  description: &quot;When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining legal hold protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted.&quot;
                },
                timestamp: {
                  type: 'string',
                  format: 'date-time',
                  readOnly: true,
                  description: 'Returns the date and time the tag was added.'
                }
              }
            }
          }
        },
        hasLegalHold: {
          type: 'boolean',
          readOnly: true,
          description: 'The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.'
        },
        hasImmutabilityPolicy: {
          type: 'boolean',
          readOnly: true,
          description: 'The hasImmutabilityPolicy public property is set to true by SRP if ImmutabilityPolicy has been created for this container. The hasImmutabilityPolicy public property is set to false by SRP if ImmutabilityPolicy has not been created for this container.'
        },
        immutableStorageWithVersioning: {
          description: 'The object level immutability property of the container. The property is immutable and can only be set to true at the container creation time. Existing containers must undergo a migration process.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'This is an immutable property, when set to true it enables object level immutability at the container level.'
            },
            timeStamp: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Returns the date and time the object level immutability was enabled.'
            },
            migrationState: {
              type: 'string',
              readOnly: true,
              enum: [ 'InProgress', 'Completed' ],
              'x-ms-enum': { name: 'MigrationState', modelAsString: true },
              description: 'This property denotes the container level immutability to object level immutability migration state.'
            }
          }
        },
        enableNfsV3RootSquash: {
          type: 'boolean',
          description: 'Enable NFSv3 root squash on blob container.'
        },
        enableNfsV3AllSquash: {
          type: 'boolean',
          description: 'Enable NFSv3 all squash on blob container.'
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
  description: 'Properties of the blob container, including Id, resource name, resource type, Etag.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'ContainerProperties',
      description: 'Properties of the blob container.',
      properties: {
        version: {
          type: 'string',
          readOnly: true,
          description: 'The version of the deleted blob container.'
        },
        deleted: {
          type: 'boolean',
          readOnly: true,
          description: 'Indicates whether the blob container was deleted.'
        },
        deletedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Blob container deletion time.'
        },
        remainingRetentionDays: {
          type: 'integer',
          readOnly: true,
          description: 'Remaining retention days for soft deleted blob container.'
        },
        defaultEncryptionScope: {
          type: 'string',
          description: 'Default the container to use specified encryption scope for all writes.'
        },
        denyEncryptionScopeOverride: {
          type: 'boolean',
          description: 'Block override of encryption scope from the container default.'
        },
        publicAccess: {
          type: 'string',
          enum: [ 'Container', 'Blob', 'None' ],
          'x-ms-enum': { name: 'PublicAccess', modelAsString: false },
          description: 'Specifies whether data in the container may be accessed publicly and the level of access.'
        },
        lastModifiedTime: {
          type: 'string',
          format: 'date-time',
          readOnly: true,
          description: 'Returns the date and time the container was last modified.'
        },
        leaseStatus: {
          type: 'string',
          readOnly: true,
          enum: [ 'Locked', 'Unlocked' ],
          'x-ms-enum': { name: 'LeaseStatus', modelAsString: true },
          description: 'The lease status of the container.'
        },
        leaseState: {
          type: 'string',
          readOnly: true,
          enum: [ 'Available', 'Leased', 'Expired', 'Breaking', 'Broken' ],
          'x-ms-enum': { name: 'LeaseState', modelAsString: true },
          description: 'Lease state of the container.'
        },
        leaseDuration: {
          type: 'string',
          readOnly: true,
          enum: [ 'Infinite', 'Fixed' ],
          'x-ms-enum': { name: 'LeaseDuration', modelAsString: true },
          description: 'Specifies whether the lease on a container is of infinite or fixed duration, only when the container is leased.'
        },
        metadata: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'A name-value pair to associate with the container as metadata.'
        },
        immutabilityPolicy: {
          readOnly: true,
          'x-ms-client-name': 'ImmutabilityPolicy',
          description: 'The ImmutabilityPolicy property of the container.',
          properties: {
            properties: {
              'x-ms-client-flatten': true,
              description: 'The properties of an ImmutabilityPolicy of a blob container.',
              properties: {
                immutabilityPeriodSinceCreationInDays: {
                  type: 'integer',
                  description: 'The immutability period for the blobs in the container since the policy creation, in days.'
                },
                state: {
                  type: 'string',
                  readOnly: true,
                  enum: [ 'Locked', 'Unlocked' ],
                  'x-ms-enum': {
                    name: 'ImmutabilityPolicyState',
                    modelAsString: true
                  },
                  description: 'The ImmutabilityPolicy state of a blob container, possible values include: Locked and Unlocked.'
                },
                allowProtectedAppendWrites: {
                  type: 'boolean',
                  description: 'This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.'
                },
                allowProtectedAppendWritesAll: {
                  type: 'boolean',
                  description: "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive."
                }
              }
            },
            etag: {
              type: 'string',
              readOnly: true,
              description: 'ImmutabilityPolicy Etag.'
            },
            updateHistory: {
              type: 'array',
              readOnly: true,
              items: {
                properties: {
                  update: {
                    type: 'string',
                    readOnly: true,
                    enum: [ 'put', 'lock', 'extend' ],
                    'x-ms-enum': {
                      name: 'ImmutabilityPolicyUpdateType',
                      modelAsString: true
                    },
                    description: 'The ImmutabilityPolicy update type of a blob container, possible values include: put, lock and extend.'
                  },
                  immutabilityPeriodSinceCreationInDays: {
                    type: 'integer',
                    readOnly: true,
                    description: 'The immutability period for the blobs in the container since the policy creation, in days.'
                  },
                  timestamp: {
                    type: 'string',
                    format: 'date-time',
                    readOnly: true,
                    description: 'Returns the date and time the ImmutabilityPolicy was updated.'
                  },
                  objectIdentifier: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Object ID of the user who updated the ImmutabilityPolicy.'
                  },
                  tenantId: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Tenant ID that issued the token for the user who updated the ImmutabilityPolicy.'
                  },
                  upn: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the User Principal Name of the user who updated the ImmutabilityPolicy.'
                  },
                  allowProtectedAppendWrites: {
                    type: 'boolean',
                    description: 'This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to an append blob while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API.'
                  },
                  allowProtectedAppendWritesAll: {
                    type: 'boolean',
                    description: "This property can only be changed for unlocked time-based retention policies. When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining immutability protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted. This property cannot be changed with ExtendImmutabilityPolicy API. The 'allowProtectedAppendWrites' and 'allowProtectedAppendWritesAll' properties are mutually exclusive."
                  }
                },
                description: 'An update history of the ImmutabilityPolicy of a blob container.'
              },
              description: 'The ImmutabilityPolicy update history of the blob container.'
            }
          }
        },
        legalHold: {
          readOnly: true,
          description: 'The LegalHold property of the container.',
          properties: {
            hasLegalHold: {
              type: 'boolean',
              readOnly: true,
              description: 'The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.'
            },
            tags: {
              type: 'array',
              items: {
                properties: {
                  tag: {
                    type: 'string',
                    readOnly: true,
                    description: 'The tag value.'
                  },
                  timestamp: {
                    type: 'string',
                    format: 'date-time',
                    readOnly: true,
                    description: 'Returns the date and time the tag was added.'
                  },
                  objectIdentifier: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Object ID of the user who added the tag.'
                  },
                  tenantId: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the Tenant ID that issued the token for the user who added the tag.'
                  },
                  upn: {
                    type: 'string',
                    readOnly: true,
                    description: 'Returns the User Principal Name of the user who added the tag.'
                  }
                },
                description: 'A tag of the LegalHold of a blob container.'
              },
              description: 'The list of LegalHold tags of a blob container.'
            },
            protectedAppendWritesHistory: {
              type: 'object',
              description: 'Protected append blob writes history.',
              properties: {
                allowProtectedAppendWritesAll: {
                  type: 'boolean',
                  description: "When enabled, new blocks can be written to both 'Append and Bock Blobs' while maintaining legal hold protection and compliance. Only new blocks can be added and any existing blocks cannot be modified or deleted."
                },
                timestamp: {
                  type: 'string',
                  format: 'date-time',
                  readOnly: true,
                  description: 'Returns the date and time the tag was added.'
                }
              }
            }
          }
        },
        hasLegalHold: {
          type: 'boolean',
          readOnly: true,
          description: 'The hasLegalHold public property is set to true by SRP if there are at least one existing tag. The hasLegalHold public property is set to false by SRP if all existing legal hold tags are cleared out. There can be a maximum of 1000 blob containers with hasLegalHold=true for a given account.'
        },
        hasImmutabilityPolicy: {
          type: 'boolean',
          readOnly: true,
          description: 'The hasImmutabilityPolicy public property is set to true by SRP if ImmutabilityPolicy has been created for this container. The hasImmutabilityPolicy public property is set to false by SRP if ImmutabilityPolicy has not been created for this container.'
        },
        immutableStorageWithVersioning: {
          description: 'The object level immutability property of the container. The property is immutable and can only be set to true at the container creation time. Existing containers must undergo a migration process.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'This is an immutable property, when set to true it enables object level immutability at the container level.'
            },
            timeStamp: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Returns the date and time the object level immutability was enabled.'
            },
            migrationState: {
              type: 'string',
              readOnly: true,
              enum: [ 'InProgress', 'Completed' ],
              'x-ms-enum': { name: 'MigrationState', modelAsString: true },
              description: 'This property denotes the container level immutability to object level immutability migration state.'
            }
          }
        },
        enableNfsV3RootSquash: {
          type: 'boolean',
          description: 'Enable NFSv3 root squash on blob container.'
        },
        enableNfsV3AllSquash: {
          type: 'boolean',
          description: 'Enable NFSv3 all squash on blob container.'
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
  description: 'Properties of the blob container, including Id, resource name, resource type, Etag.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/blob.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

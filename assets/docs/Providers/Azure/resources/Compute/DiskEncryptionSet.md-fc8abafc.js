// docs/Providers/Azure/resources/Compute/DiskEncryptionSet.md
var frontmatter = {
	"id": "DiskEncryptionSet",
	"title": "DiskEncryptionSet"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create a disk encryption set.",
				"id": "create-a-disk-encryption-set",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a disk encryption set with key vault from a different subscription.",
				"id": "create-a-disk-encryption-set-with-key-vault-from-a-different-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a disk encryption set with key vault from a different tenant.",
				"id": "create-a-disk-encryption-set-with-key-vault-from-a-different-tenant",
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
var contentHtml = `<h1 id="disk-encryption-set">DiskEncryptionSet</h1>
<p>Provides a <strong>DiskEncryptionSet</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-disk-encryption-set">Create a disk encryption set.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DiskEncryptionSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDiskEncryptionSet&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      identity: { type: &quot;SystemAssigned&quot; },
      properties: {
        activeKey: {
          sourceVault: {
            id: &quot;/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.KeyVault/vaults/myVMVault&quot;,
          },
          keyUrl: &quot;https://myvmvault.vault-int.azure-int.net/keys/{key}&quot;,
        },
        encryptionType: &quot;EncryptionAtRestWithCustomerKey&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      vault: &quot;myVault&quot;,
      key: &quot;myKey&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DiskEncryptionSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">identity</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"SystemAssigned"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">activeKey</span>: {
          <span class="hljs-attr">sourceVault</span>: {
            <span class="hljs-attr">id</span>: <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/myResourceGroup/providers/Microsoft.KeyVault/vaults/myVMVault"</span>,
          },
          <span class="hljs-attr">keyUrl</span>: <span class="hljs-string">"https://myvmvault.vault-int.azure-int.net/keys/{key}"</span>,
        },
        <span class="hljs-attr">encryptionType</span>: <span class="hljs-string">"EncryptionAtRestWithCustomerKey"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
      <span class="hljs-attr">key</span>: <span class="hljs-string">"myKey"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-disk-encryption-set-with-key-vault-from-a-different-subscription">Create a disk encryption set with key vault from a different subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DiskEncryptionSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDiskEncryptionSet&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      identity: { type: &quot;SystemAssigned&quot; },
      properties: {
        activeKey: {
          keyUrl:
            &quot;https://myvaultdifferentsub.vault-int.azure-int.net/keys/{key}&quot;,
        },
        encryptionType: &quot;EncryptionAtRestWithCustomerKey&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      vault: &quot;myVault&quot;,
      key: &quot;myKey&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DiskEncryptionSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">identity</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">"SystemAssigned"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">activeKey</span>: {
          <span class="hljs-attr">keyUrl</span>:
            <span class="hljs-string">"https://myvaultdifferentsub.vault-int.azure-int.net/keys/{key}"</span>,
        },
        <span class="hljs-attr">encryptionType</span>: <span class="hljs-string">"EncryptionAtRestWithCustomerKey"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
      <span class="hljs-attr">key</span>: <span class="hljs-string">"myKey"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-disk-encryption-set-with-key-vault-from-a-different-tenant">Create a disk encryption set with key vault from a different tenant.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;DiskEncryptionSet&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myDiskEncryptionSet&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      identity: {
        type: &quot;UserAssigned&quot;,
        userAssignedIdentities: {
          &quot;/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}&quot;:
            {},
        },
      },
      properties: {
        activeKey: {
          keyUrl:
            &quot;https://myvaultdifferenttenant.vault-int.azure-int.net/keys/{key}&quot;,
        },
        encryptionType: &quot;EncryptionAtRestWithCustomerKey&quot;,
        federatedClientId: &quot;00000000-0000-0000-0000-000000000000&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      managedIdentities: [&quot;myUserAssignedIdentity&quot;],
      vault: &quot;myVault&quot;,
      key: &quot;myKey&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"DiskEncryptionSet"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">identity</span>: {
        <span class="hljs-attr">type</span>: <span class="hljs-string">"UserAssigned"</span>,
        <span class="hljs-attr">userAssignedIdentities</span>: {
          <span class="hljs-string">"/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}"</span>:
            {},
        },
      },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">activeKey</span>: {
          <span class="hljs-attr">keyUrl</span>:
            <span class="hljs-string">"https://myvaultdifferenttenant.vault-int.azure-int.net/keys/{key}"</span>,
        },
        <span class="hljs-attr">encryptionType</span>: <span class="hljs-string">"EncryptionAtRestWithCustomerKey"</span>,
        <span class="hljs-attr">federatedClientId</span>: <span class="hljs-string">"00000000-0000-0000-0000-000000000000"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">managedIdentities</span>: [<span class="hljs-string">"myUserAssignedIdentity"</span>],
      <span class="hljs-attr">vault</span>: <span class="hljs-string">"myVault"</span>,
      <span class="hljs-attr">key</span>: <span class="hljs-string">"myKey"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../KeyVault/Vault.md">Vault</a></li>
<li><a href="../KeyVault/Key.md">Key</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    identity: {
      properties: {
        type: {
          type: 'string',
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': {
            name: 'DiskEncryptionSetIdentityType',
            modelAsString: true
          },
          description: 'The type of Managed Identity used by the DiskEncryptionSet. Only SystemAssigned is supported for new creations. Disk Encryption Sets can be updated with Identity type None during migration of subscription to a new Azure Active Directory tenant; it will cause the encrypted resources to lose access to the keys.'
        },
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The object id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-identity-principal-id header in the PUT request if the resource has a systemAssigned(implicit) identity'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-client-tenant-id header in the PUT request if the resource has a systemAssigned(implicit) identity'
        },
        userAssignedIdentities: {
          description: &quot;The list of user identities associated with the disk encryption set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.&quot;,
          type: 'object',
          additionalProperties: {
            type: 'object',
            'x-ms-client-name': 'userAssignedIdentitiesValue',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          }
        }
      },
      description: 'The managed identity for the disk encryption set. It should be given permission on the key vault before it can be used to encrypt disks.'
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        encryptionType: {
          type: 'string',
          description: 'The type of key used to encrypt the data of the disk.',
          enum: [
            'EncryptionAtRestWithCustomerKey',
            'EncryptionAtRestWithPlatformAndCustomerKeys',
            'ConfidentialVmEncryptedWithCustomerKey'
          ],
          'x-ms-enum': {
            name: 'DiskEncryptionSetType',
            modelAsString: true,
            values: [
              {
                value: 'EncryptionAtRestWithCustomerKey',
                description: 'Resource using diskEncryptionSet would be encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
              },
              {
                value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                description: 'Resource using diskEncryptionSet would be encrypted at rest with two layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
              },
              {
                value: 'ConfidentialVmEncryptedWithCustomerKey',
                description: 'Confidential VM supported disk and VM guest state would be encrypted with customer managed key.'
              }
            ]
          }
        },
        activeKey: {
          description: 'The key vault key which is currently used by this disk encryption set.',
          properties: {
            sourceVault: {
              description: 'Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.',
              properties: { id: { type: 'string', description: 'Resource Id' } }
            },
            keyUrl: {
              type: 'string',
              description: 'Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.'
            }
          },
          required: [ 'keyUrl' ]
        },
        previousKeys: {
          type: 'array',
          readOnly: true,
          items: {
            properties: {
              sourceVault: {
                description: 'Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.',
                properties: { id: { type: 'string', description: 'Resource Id' } }
              },
              keyUrl: {
                type: 'string',
                description: 'Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.'
              }
            },
            required: [ 'keyUrl' ],
            description: 'Key Vault Key Url to be used for server side encryption of Managed Disks and Snapshots'
          },
          'x-ms-identifiers': [ 'sourceVault/id' ],
          description: 'A readonly collection of key vault keys previously used by this disk encryption set while a key rotation is in progress. It will be empty if there is no ongoing key rotation.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk encryption set provisioning state.'
        },
        rotationToLatestKeyVersionEnabled: {
          type: 'boolean',
          description: 'Set this flag to true to enable auto-updating of this disk encryption set to the latest key version.'
        },
        lastKeyRotationTimestamp: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the active key of this disk encryption set was updated.'
        },
        autoKeyRotationError: {
          readOnly: true,
          description: 'The error that was encountered during auto-key rotation. If an error is present, then auto-key rotation will not be attempted until the error on this disk encryption set is fixed.',
          properties: {
            details: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The error code.' },
                  target: {
                    type: 'string',
                    description: 'The target of the particular error.'
                  },
                  message: { type: 'string', description: 'The error message.' }
                },
                description: 'Api error base.'
              },
              'x-ms-identifiers': [ 'message', 'target' ],
              description: 'The Api error details'
            },
            innererror: {
              description: 'The Api inner error',
              properties: {
                exceptiontype: { type: 'string', description: 'The exception type.' },
                errordetail: {
                  type: 'string',
                  description: 'The internal error message or exception dump.'
                }
              }
            },
            code: { type: 'string', description: 'The error code.' },
            target: {
              type: 'string',
              description: 'The target of the particular error.'
            },
            message: { type: 'string', description: 'The error message.' }
          }
        },
        federatedClientId: {
          type: 'string',
          description: &quot;Multi-tenant application client id to access key vault in a different tenant. Setting the value to 'None' will clear the property.&quot;
        }
      }
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'disk encryption set resource.'
}
" style="position: relative;">{
  properties: {
    identity: {
      properties: {
        type: {
          type: 'string',
          enum: [
            'SystemAssigned',
            'UserAssigned',
            'SystemAssigned, UserAssigned',
            'None'
          ],
          'x-ms-enum': {
            name: 'DiskEncryptionSetIdentityType',
            modelAsString: true
          },
          description: 'The type of Managed Identity used by the DiskEncryptionSet. Only SystemAssigned is supported for new creations. Disk Encryption Sets can be updated with Identity type None during migration of subscription to a new Azure Active Directory tenant; it will cause the encrypted resources to lose access to the keys.'
        },
        principalId: {
          readOnly: true,
          type: 'string',
          description: 'The object id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-identity-principal-id header in the PUT request if the resource has a systemAssigned(implicit) identity'
        },
        tenantId: {
          readOnly: true,
          type: 'string',
          description: 'The tenant id of the Managed Identity Resource. This will be sent to the RP from ARM via the x-ms-client-tenant-id header in the PUT request if the resource has a systemAssigned(implicit) identity'
        },
        userAssignedIdentities: {
          description: "The list of user identities associated with the disk encryption set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
          type: 'object',
          additionalProperties: {
            type: 'object',
            'x-ms-client-name': 'userAssignedIdentitiesValue',
            properties: {
              principalId: {
                readOnly: true,
                type: 'string',
                description: 'The principal id of user assigned identity.'
              },
              clientId: {
                readOnly: true,
                type: 'string',
                description: 'The client id of user assigned identity.'
              }
            }
          }
        }
      },
      description: 'The managed identity for the disk encryption set. It should be given permission on the key vault before it can be used to encrypt disks.'
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        encryptionType: {
          type: 'string',
          description: 'The type of key used to encrypt the data of the disk.',
          enum: [
            'EncryptionAtRestWithCustomerKey',
            'EncryptionAtRestWithPlatformAndCustomerKeys',
            'ConfidentialVmEncryptedWithCustomerKey'
          ],
          'x-ms-enum': {
            name: 'DiskEncryptionSetType',
            modelAsString: true,
            values: [
              {
                value: 'EncryptionAtRestWithCustomerKey',
                description: 'Resource using diskEncryptionSet would be encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
              },
              {
                value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                description: 'Resource using diskEncryptionSet would be encrypted at rest with two layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
              },
              {
                value: 'ConfidentialVmEncryptedWithCustomerKey',
                description: 'Confidential VM supported disk and VM guest state would be encrypted with customer managed key.'
              }
            ]
          }
        },
        activeKey: {
          description: 'The key vault key which is currently used by this disk encryption set.',
          properties: {
            sourceVault: {
              description: 'Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.',
              properties: { id: { type: 'string', description: 'Resource Id' } }
            },
            keyUrl: {
              type: 'string',
              description: 'Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.'
            }
          },
          required: [ 'keyUrl' ]
        },
        previousKeys: {
          type: 'array',
          readOnly: true,
          items: {
            properties: {
              sourceVault: {
                description: 'Resource id of the KeyVault containing the key or secret. This property is optional and cannot be used if the KeyVault subscription is not the same as the Disk Encryption Set subscription.',
                properties: { id: { type: 'string', description: 'Resource Id' } }
              },
              keyUrl: {
                type: 'string',
                description: 'Fully versioned Key Url pointing to a key in KeyVault. Version segment of the Url is required regardless of rotationToLatestKeyVersionEnabled value.'
              }
            },
            required: [ 'keyUrl' ],
            description: 'Key Vault Key Url to be used for server side encryption of Managed Disks and Snapshots'
          },
          'x-ms-identifiers': [ 'sourceVault/id' ],
          description: 'A readonly collection of key vault keys previously used by this disk encryption set while a key rotation is in progress. It will be empty if there is no ongoing key rotation.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk encryption set provisioning state.'
        },
        rotationToLatestKeyVersionEnabled: {
          type: 'boolean',
          description: 'Set this flag to true to enable auto-updating of this disk encryption set to the latest key version.'
        },
        lastKeyRotationTimestamp: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the active key of this disk encryption set was updated.'
        },
        autoKeyRotationError: {
          readOnly: true,
          description: 'The error that was encountered during auto-key rotation. If an error is present, then auto-key rotation will not be attempted until the error on this disk encryption set is fixed.',
          properties: {
            details: {
              type: 'array',
              items: {
                properties: {
                  code: { type: 'string', description: 'The error code.' },
                  target: {
                    type: 'string',
                    description: 'The target of the particular error.'
                  },
                  message: { type: 'string', description: 'The error message.' }
                },
                description: 'Api error base.'
              },
              'x-ms-identifiers': [ 'message', 'target' ],
              description: 'The Api error details'
            },
            innererror: {
              description: 'The Api inner error',
              properties: {
                exceptiontype: { type: 'string', description: 'The exception type.' },
                errordetail: {
                  type: 'string',
                  description: 'The internal error message or exception dump.'
                }
              }
            },
            code: { type: 'string', description: 'The error code.' },
            target: {
              type: 'string',
              description: 'The target of the particular error.'
            },
            message: { type: 'string', description: 'The error message.' }
          }
        },
        federatedClientId: {
          type: 'string',
          description: "Multi-tenant application client id to access key vault in a different tenant. Setting the value to 'None' will clear the property."
        }
      }
    }
  },
  allOf: [
    {
      description: 'The Resource model definition.',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource Id' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'Resource name'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        },
        location: { type: 'string', description: 'Resource location' },
        tags: {
          type: 'object',
          additionalProperties: { type: 'string' },
          description: 'Resource tags'
        }
      },
      required: [ 'location' ],
      'x-ms-azure-resource': true
    }
  ],
  description: 'disk encryption set resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-02</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/DiskRP/stable/2022-03-02/diskEncryptionSet.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

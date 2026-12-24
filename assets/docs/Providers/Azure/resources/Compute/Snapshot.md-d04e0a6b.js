// docs/Providers/Azure/resources/Compute/Snapshot.md
var frontmatter = {
	"id": "Snapshot",
	"title": "Snapshot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "Create a snapshot from an existing snapshot in the same or a different subscription.",
				"id": "create-a-snapshot-from-an-existing-snapshot-in-the-same-or-a-different-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a snapshot by importing an unmanaged blob from the same subscription.",
				"id": "create-a-snapshot-by-importing-an-unmanaged-blob-from-the-same-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a snapshot by importing an unmanaged blob from a different subscription.",
				"id": "create-a-snapshot-by-importing-an-unmanaged-blob-from-a-different-subscription",
				"level": 3,
				"children": []
			},
			{
				"value": "Create a snapshot from an existing snapshot in the same or a different subscription in a different region.",
				"id": "create-a-snapshot-from-an-existing-snapshot-in-the-same-or-a-different-subscription-in-a-different-region",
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
var contentHtml = `<h1 id="snapshot">Snapshot</h1>
<p>Provides a <strong>Snapshot</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-snapshot-from-an-existing-snapshot-in-the-same-or-a-different-subscription">Create a snapshot from an existing snapshot in the same or a different subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Snapshot&quot;,
    group: &quot;Compute&quot;,
    name: &quot;mySnapshot&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Copy&quot;,
          sourceResourceId:
            &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot1&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Snapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Copy"</span>,
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot1"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-snapshot-by-importing-an-unmanaged-blob-from-the-same-subscription">Create a snapshot by importing an unmanaged blob from the same subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Snapshot&quot;,
    group: &quot;Compute&quot;,
    name: &quot;mySnapshot&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Import&quot;,
          sourceUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Snapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Import"</span>,
          <span class="hljs-attr">sourceUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-snapshot-by-importing-an-unmanaged-blob-from-a-different-subscription">Create a snapshot by importing an unmanaged blob from a different subscription.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Snapshot&quot;,
    group: &quot;Compute&quot;,
    name: &quot;mySnapshot&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;Import&quot;,
          storageAccountId:
            &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount&quot;,
          sourceUri:
            &quot;https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Snapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"Import"</span>,
          <span class="hljs-attr">storageAccountId</span>:
            <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Storage/storageAccounts/myStorageAccount"</span>,
          <span class="hljs-attr">sourceUri</span>:
            <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/osimages/osimage.vhd"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-snapshot-from-an-existing-snapshot-in-the-same-or-a-different-subscription-in-a-different-region">Create a snapshot from an existing snapshot in the same or a different subscription in a different region.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Snapshot&quot;,
    group: &quot;Compute&quot;,
    name: &quot;mySnapshot&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        creationData: {
          createOption: &quot;CopyStart&quot;,
          sourceResourceId:
            &quot;subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot1&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      storageAccount: &quot;myStorageAccount&quot;,
      image: &quot;myImage&quot;,
      diskEncryptionSet: &quot;myDiskEncryptionSet&quot;,
      diskAccess: &quot;myDiskAccess&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Snapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">createOption</span>: <span class="hljs-string">"CopyStart"</span>,
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"subscriptions/{subscription-id}/resourceGroups/myResourceGroup/providers/Microsoft.Compute/snapshots/mySnapshot1"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">storageAccount</span>: <span class="hljs-string">"myStorageAccount"</span>,
      <span class="hljs-attr">image</span>: <span class="hljs-string">"myImage"</span>,
      <span class="hljs-attr">diskEncryptionSet</span>: <span class="hljs-string">"myDiskEncryptionSet"</span>,
      <span class="hljs-attr">diskAccess</span>: <span class="hljs-string">"myDiskAccess"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Storage/StorageAccount.md">StorageAccount</a></li>
<li><a href="../Compute/Image.md">Image</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/DiskAccess.md">DiskAccess</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    managedBy: {
      readOnly: true,
      type: 'string',
      description: 'Unused. Always Null.'
    },
    sku: {
      properties: {
        name: {
          type: 'string',
          enum: [ 'Standard_LRS', 'Premium_LRS', 'Standard_ZRS' ],
          'x-ms-enum': {
            name: 'SnapshotStorageAccountTypes',
            modelAsString: true,
            values: [
              {
                value: 'Standard_LRS',
                description: 'Standard HDD locally redundant storage'
              },
              {
                value: 'Premium_LRS',
                description: 'Premium SSD locally redundant storage'
              },
              {
                value: 'Standard_ZRS',
                description: 'Standard zone redundant storage'
              }
            ]
          },
          description: 'The sku name.'
        },
        tier: {
          type: 'string',
          readOnly: true,
          description: 'The sku tier.'
        }
      },
      description: 'The snapshots sku name. Can be Standard_LRS, Premium_LRS, or Standard_ZRS. This is an optional parameter for incremental snapshot and the default behavior is the SKU will be set to the same sku as the previous snapshot'
    },
    extendedLocation: {
      description: 'The extended location where the snapshot will be created. Extended location cannot be changed.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the snapshot was created.'
        },
        osType: {
          type: 'string',
          description: 'The Operating System type.',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        purchasePlan: {
          description: 'Purchase plan information for the image from which the source disk for the snapshot was originally created.',
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: {
              type: 'string',
              description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
            },
            promotionCode: {
              type: 'string',
              description: 'The Offer Promotion Code.'
            }
          },
          required: [ 'publisher', 'name', 'product' ]
        },
        supportedCapabilities: {
          description: 'List of supported capabilities for the image from which the source disk from the snapshot was originally created.',
          type: 'object',
          properties: {
            acceleratedNetwork: {
              type: 'boolean',
              description: 'True if the image from which the OS disk is created supports accelerated networking.'
            },
            architecture: {
              type: 'string',
              description: 'CPU architecture supported by an OS disk.',
              enum: [ 'x64', 'Arm64' ],
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            }
          }
        },
        creationData: {
          description: 'Disk source information. CreationData information cannot be changed after the disk has been created.',
          properties: {
            createOption: {
              type: 'string',
              enum: [
                'Empty',
                'Attach',
                'FromImage',
                'Import',
                'Copy',
                'Restore',
                'Upload',
                'CopyStart',
                'ImportSecure',
                'UploadPreparedSecure'
              ],
              'x-ms-enum': {
                name: 'DiskCreateOption',
                modelAsString: true,
                values: [
                  {
                    value: 'Empty',
                    description: 'Create an empty data disk of a size given by diskSizeGB.'
                  },
                  {
                    value: 'Attach',
                    description: 'Disk will be attached to a VM.'
                  },
                  {
                    value: 'FromImage',
                    description: 'Create a new disk from a platform image specified by the given imageReference or galleryImageReference.'
                  },
                  {
                    value: 'Import',
                    description: 'Create a disk by importing from a blob specified by a sourceUri in a storage account specified by storageAccountId.'
                  },
                  {
                    value: 'Copy',
                    description: 'Create a new disk or snapshot by copying from a disk or snapshot specified by the given sourceResourceId.'
                  },
                  {
                    value: 'Restore',
                    description: 'Create a new disk by copying from a backup recovery point.'
                  },
                  {
                    value: 'Upload',
                    description: 'Create a new disk by obtaining a write token and using it to directly upload the contents of the disk.'
                  },
                  {
                    value: 'CopyStart',
                    description: 'Create a new disk by using a deep copy process, where the resource creation is considered complete only after all data has been copied from the source.'
                  },
                  {
                    value: 'ImportSecure',
                    description: 'Similar to Import create option. Create a new Trusted Launch VM or Confidential VM supported disk by importing additional blob for VM guest state specified by securityDataUri in storage account specified by storageAccountId'
                  },
                  {
                    value: 'UploadPreparedSecure',
                    description: 'Similar to Upload create option. Create a new Trusted Launch VM or Confidential VM supported disk and upload using write token in both disk and VM guest state'
                  }
                ]
              },
              description: &quot;This enumerates the possible sources of a disk's creation.&quot;
            },
            storageAccountId: {
              type: 'string',
              description: 'Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.'
            },
            imageReference: {
              description: 'Disk source information for PIR or user images.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: &quot;If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.&quot;
                }
              }
            },
            galleryImageReference: {
              description: 'Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: &quot;If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null.&quot;
                }
              }
            },
            sourceUri: {
              type: 'string',
              description: 'If createOption is Import, this is the URI of a blob to be imported into a managed disk.'
            },
            sourceResourceId: {
              type: 'string',
              description: 'If createOption is Copy, this is the ARM id of the source snapshot or disk.'
            },
            sourceUniqueId: {
              readOnly: true,
              type: 'string',
              description: 'If this field is set, this is the unique id identifying the source of this resource.'
            },
            uploadSizeBytes: {
              type: 'integer',
              format: 'int64',
              description: 'If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).'
            },
            logicalSectorSize: {
              type: 'integer',
              format: 'int32',
              description: 'Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.'
            },
            securityDataUri: {
              type: 'string',
              description: 'If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.'
            }
          },
          required: [ 'createOption' ]
        },
        diskSizeGB: {
          type: 'integer',
          format: 'int32',
          description: &quot;If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size.&quot;
        },
        diskSizeBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The size of the disk in bytes. This field is read only.'
        },
        diskState: {
          description: 'The state of the snapshot.',
          type: 'string',
          readOnly: true,
          enum: [
            'Unattached',
            'Attached',
            'Reserved',
            'Frozen',
            'ActiveSAS',
            'ActiveSASFrozen',
            'ReadyToUpload',
            'ActiveUpload'
          ],
          'x-ms-enum': {
            name: 'DiskState',
            modelAsString: true,
            values: [
              {
                value: 'Unattached',
                description: 'The disk is not being used and can be attached to a VM.'
              },
              {
                value: 'Attached',
                description: 'The disk is currently attached to a running VM.'
              },
              {
                value: 'Reserved',
                description: 'The disk is attached to a stopped-deallocated VM.'
              },
              {
                value: 'Frozen',
                description: 'The disk is attached to a VM which is in hibernated state.'
              },
              {
                value: 'ActiveSAS',
                description: 'The disk currently has an Active SAS Uri associated with it.'
              },
              {
                value: 'ActiveSASFrozen',
                description: 'The disk is attached to a VM in hibernated state and has an active SAS URI associated with it.'
              },
              {
                value: 'ReadyToUpload',
                description: 'A disk is ready to be created by upload by requesting a write token.'
              },
              {
                value: 'ActiveUpload',
                description: 'A disk is created for upload and a write token has been issued for uploading to it.'
              }
            ]
          }
        },
        uniqueId: {
          type: 'string',
          readOnly: true,
          description: 'Unique Guid identifying the resource.'
        },
        encryptionSettingsCollection: {
          description: 'Encryption settings collection used be Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.'
            },
            encryptionSettings: {
              type: 'array',
              items: {
                properties: {
                  diskEncryptionKey: {
                    description: 'Key Vault Secret Url and vault id of the disk encryption key',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      secretUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'secretUrl', 'sourceVault' ]
                  },
                  keyEncryptionKey: {
                    description: 'Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      keyUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'keyUrl', 'sourceVault' ]
                  }
                },
                description: 'Encryption settings for one disk volume.'
              },
              'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
              description: 'A collection of encryption settings, one for each disk volume.'
            },
            encryptionSettingsVersion: {
              type: 'string',
              description: &quot;Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption.&quot;
            }
          },
          required: [ 'enabled' ]
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk provisioning state.'
        },
        incremental: {
          type: 'boolean',
          description: 'Whether a snapshot is incremental. Incremental snapshots on the same disk occupy less space than full snapshots and can be diffed.'
        },
        encryption: {
          description: 'Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.',
          properties: {
            diskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set to use for enabling encryption at rest.'
            },
            type: {
              type: 'string',
              description: 'The type of key used to encrypt the data of the disk.',
              enum: [
                'EncryptionAtRestWithPlatformKey',
                'EncryptionAtRestWithCustomerKey',
                'EncryptionAtRestWithPlatformAndCustomerKeys'
              ],
              'x-ms-enum': {
                name: 'EncryptionType',
                modelAsString: true,
                values: [
                  {
                    value: 'EncryptionAtRestWithPlatformKey',
                    description: 'Disk is encrypted at rest with Platform managed key. It is the default encryption type. This is not a valid encryption type for disk encryption sets.'
                  },
                  {
                    value: 'EncryptionAtRestWithCustomerKey',
                    description: 'Disk is encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
                  },
                  {
                    value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                    description: 'Disk is encrypted at rest with 2 layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
                  }
                ]
              }
            }
          }
        },
        networkAccessPolicy: {
          type: 'string',
          description: 'Policy for accessing the disk via network.',
          enum: [ 'AllowAll', 'AllowPrivate', 'DenyAll' ],
          'x-ms-enum': {
            name: 'NetworkAccessPolicy',
            modelAsString: true,
            values: [
              {
                value: 'AllowAll',
                description: 'The disk can be exported or uploaded to from any network.'
              },
              {
                value: 'AllowPrivate',
                description: &quot;The disk can be exported or uploaded to using a DiskAccess resource's private endpoints.&quot;
              },
              {
                value: 'DenyAll',
                description: 'The disk cannot be exported.'
              }
            ]
          }
        },
        diskAccessId: {
          type: 'string',
          description: 'ARM id of the DiskAccess resource for using private endpoints on disks.'
        },
        securityProfile: {
          description: 'Contains the security related information for the resource.',
          properties: {
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the VM. Applicable for OS disks only.',
              enum: [
                'TrustedLaunch',
                'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithCustomerKey'
              ],
              'x-ms-enum': {
                name: 'DiskSecurityTypes',
                modelAsString: true,
                values: [
                  {
                    value: 'TrustedLaunch',
                    description: 'Trusted Launch provides security features such as secure boot and virtual Trusted Platform Module (vTPM)'
                  },
                  {
                    value: 'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with only VM guest state encrypted'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a platform managed key'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithCustomerKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a customer managed key'
                  }
                ]
              }
            },
            secureVMDiskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key'
            }
          }
        },
        supportsHibernation: {
          type: 'boolean',
          description: 'Indicates the OS on a snapshot supports hibernation.'
        },
        publicNetworkAccess: {
          type: 'string',
          description: 'Policy for controlling export on the disk.',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccess',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'You can generate a SAS URI to access the underlying data of the disk publicly on the internet when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              },
              {
                value: 'Disabled',
                description: 'You cannot access the underlying data of the disk publicly on the internet even when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              }
            ]
          }
        },
        completionPercent: {
          type: 'number',
          description: 'Percentage complete for the background copy when a resource is created via the CopyStart operation.'
        },
        copyCompletionError: {
          description: 'Indicates the error details if the background copy of a resource created via the CopyStart operation fails.',
          type: 'object',
          properties: {
            errorCode: {
              type: 'string',
              description: 'Indicates the error code if the background copy of a resource created via the CopyStart operation fails.',
              enum: [ 'CopySourceNotFound' ],
              'x-ms-enum': {
                name: 'CopyCompletionErrorReason',
                modelAsString: true,
                values: [
                  {
                    value: 'CopySourceNotFound',
                    description: 'Indicates that the source snapshot was deleted while the background copy of the resource created via CopyStart operation was in progress.'
                  }
                ]
              }
            },
            errorMessage: {
              type: 'string',
              description: 'Indicates the error message if the background copy of a resource created via the CopyStart operation fails.'
            }
          },
          required: [ 'errorCode', 'errorMessage' ]
        },
        dataAccessAuthMode: {
          type: 'string',
          description: 'Additional authentication requirements when exporting or uploading to a disk or snapshot.',
          enum: [ 'AzureActiveDirectory', 'None' ],
          'x-ms-enum': {
            name: 'DataAccessAuthMode',
            modelAsString: true,
            values: [
              {
                value: 'AzureActiveDirectory',
                description: 'When export/upload URL is used, the system checks if the user has an identity in Azure Active Directory and has necessary permissions to export/upload the data. Please refer to aka.ms/DisksAzureADAuth.'
              },
              {
                value: 'None',
                description: 'No additional authentication would be performed when accessing export/upload URL.'
              }
            ]
          }
        }
      },
      required: [ 'creationData' ],
      description: 'Snapshot resource properties.'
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
  description: 'Snapshot resource.'
}
" style="position: relative;">{
  properties: {
    managedBy: {
      readOnly: true,
      type: 'string',
      description: 'Unused. Always Null.'
    },
    sku: {
      properties: {
        name: {
          type: 'string',
          enum: [ 'Standard_LRS', 'Premium_LRS', 'Standard_ZRS' ],
          'x-ms-enum': {
            name: 'SnapshotStorageAccountTypes',
            modelAsString: true,
            values: [
              {
                value: 'Standard_LRS',
                description: 'Standard HDD locally redundant storage'
              },
              {
                value: 'Premium_LRS',
                description: 'Premium SSD locally redundant storage'
              },
              {
                value: 'Standard_ZRS',
                description: 'Standard zone redundant storage'
              }
            ]
          },
          description: 'The sku name.'
        },
        tier: {
          type: 'string',
          readOnly: true,
          description: 'The sku tier.'
        }
      },
      description: 'The snapshots sku name. Can be Standard_LRS, Premium_LRS, or Standard_ZRS. This is an optional parameter for incremental snapshot and the default behavior is the SKU will be set to the same sku as the previous snapshot'
    },
    extendedLocation: {
      description: 'The extended location where the snapshot will be created. Extended location cannot be changed.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the extended location.'
        },
        type: {
          description: 'The type of the extended location.',
          type: 'string',
          enum: [ 'EdgeZone' ],
          'x-ms-enum': { name: 'ExtendedLocationTypes', modelAsString: true }
        }
      }
    },
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The time when the snapshot was created.'
        },
        osType: {
          type: 'string',
          description: 'The Operating System type.',
          enum: [ 'Windows', 'Linux' ],
          'x-ms-enum': { name: 'OperatingSystemTypes', modelAsString: false }
        },
        hyperVGeneration: {
          type: 'string',
          description: 'The hypervisor generation of the Virtual Machine. Applicable to OS disks only.',
          enum: [ 'V1', 'V2' ],
          'x-ms-enum': { name: 'HyperVGeneration', modelAsString: true }
        },
        purchasePlan: {
          description: 'Purchase plan information for the image from which the source disk for the snapshot was originally created.',
          properties: {
            name: { type: 'string', description: 'The plan ID.' },
            publisher: { type: 'string', description: 'The publisher ID.' },
            product: {
              type: 'string',
              description: 'Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.'
            },
            promotionCode: {
              type: 'string',
              description: 'The Offer Promotion Code.'
            }
          },
          required: [ 'publisher', 'name', 'product' ]
        },
        supportedCapabilities: {
          description: 'List of supported capabilities for the image from which the source disk from the snapshot was originally created.',
          type: 'object',
          properties: {
            acceleratedNetwork: {
              type: 'boolean',
              description: 'True if the image from which the OS disk is created supports accelerated networking.'
            },
            architecture: {
              type: 'string',
              description: 'CPU architecture supported by an OS disk.',
              enum: [ 'x64', 'Arm64' ],
              'x-ms-enum': { name: 'Architecture', modelAsString: true }
            }
          }
        },
        creationData: {
          description: 'Disk source information. CreationData information cannot be changed after the disk has been created.',
          properties: {
            createOption: {
              type: 'string',
              enum: [
                'Empty',
                'Attach',
                'FromImage',
                'Import',
                'Copy',
                'Restore',
                'Upload',
                'CopyStart',
                'ImportSecure',
                'UploadPreparedSecure'
              ],
              'x-ms-enum': {
                name: 'DiskCreateOption',
                modelAsString: true,
                values: [
                  {
                    value: 'Empty',
                    description: 'Create an empty data disk of a size given by diskSizeGB.'
                  },
                  {
                    value: 'Attach',
                    description: 'Disk will be attached to a VM.'
                  },
                  {
                    value: 'FromImage',
                    description: 'Create a new disk from a platform image specified by the given imageReference or galleryImageReference.'
                  },
                  {
                    value: 'Import',
                    description: 'Create a disk by importing from a blob specified by a sourceUri in a storage account specified by storageAccountId.'
                  },
                  {
                    value: 'Copy',
                    description: 'Create a new disk or snapshot by copying from a disk or snapshot specified by the given sourceResourceId.'
                  },
                  {
                    value: 'Restore',
                    description: 'Create a new disk by copying from a backup recovery point.'
                  },
                  {
                    value: 'Upload',
                    description: 'Create a new disk by obtaining a write token and using it to directly upload the contents of the disk.'
                  },
                  {
                    value: 'CopyStart',
                    description: 'Create a new disk by using a deep copy process, where the resource creation is considered complete only after all data has been copied from the source.'
                  },
                  {
                    value: 'ImportSecure',
                    description: 'Similar to Import create option. Create a new Trusted Launch VM or Confidential VM supported disk by importing additional blob for VM guest state specified by securityDataUri in storage account specified by storageAccountId'
                  },
                  {
                    value: 'UploadPreparedSecure',
                    description: 'Similar to Upload create option. Create a new Trusted Launch VM or Confidential VM supported disk and upload using write token in both disk and VM guest state'
                  }
                ]
              },
              description: "This enumerates the possible sources of a disk's creation."
            },
            storageAccountId: {
              type: 'string',
              description: 'Required if createOption is Import. The Azure Resource Manager identifier of the storage account containing the blob to import as a disk.'
            },
            imageReference: {
              description: 'Disk source information for PIR or user images.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null."
                }
              }
            },
            galleryImageReference: {
              description: 'Required if creating from a Gallery Image. The id/sharedGalleryImageId/communityGalleryImageId of the ImageDiskReference will be the ARM id of the shared galley image version from which to create a disk.',
              properties: {
                id: {
                  type: 'string',
                  description: 'A relative uri containing either a Platform Image Repository, user image, or Azure Compute Gallery image reference.'
                },
                sharedGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a direct shared Azure Compute Gallery image reference.'
                },
                communityGalleryImageId: {
                  type: 'string',
                  description: 'A relative uri containing a community Azure Compute Gallery image reference.'
                },
                lun: {
                  type: 'integer',
                  format: 'int32',
                  description: "If the disk is created from an image's data disk, this is an index that indicates which of the data disks in the image to use. For OS disks, this field is null."
                }
              }
            },
            sourceUri: {
              type: 'string',
              description: 'If createOption is Import, this is the URI of a blob to be imported into a managed disk.'
            },
            sourceResourceId: {
              type: 'string',
              description: 'If createOption is Copy, this is the ARM id of the source snapshot or disk.'
            },
            sourceUniqueId: {
              readOnly: true,
              type: 'string',
              description: 'If this field is set, this is the unique id identifying the source of this resource.'
            },
            uploadSizeBytes: {
              type: 'integer',
              format: 'int64',
              description: 'If createOption is Upload, this is the size of the contents of the upload including the VHD footer. This value should be between 20972032 (20 MiB + 512 bytes for the VHD footer) and 35183298347520 bytes (32 TiB + 512 bytes for the VHD footer).'
            },
            logicalSectorSize: {
              type: 'integer',
              format: 'int32',
              description: 'Logical sector size in bytes for Ultra disks. Supported values are 512 ad 4096. 4096 is the default.'
            },
            securityDataUri: {
              type: 'string',
              description: 'If createOption is ImportSecure, this is the URI of a blob to be imported into VM guest state.'
            }
          },
          required: [ 'createOption' ]
        },
        diskSizeGB: {
          type: 'integer',
          format: 'int32',
          description: "If creationData.createOption is Empty, this field is mandatory and it indicates the size of the disk to create. If this field is present for updates or creation with other options, it indicates a resize. Resizes are only allowed if the disk is not attached to a running VM, and can only increase the disk's size."
        },
        diskSizeBytes: {
          type: 'integer',
          format: 'int64',
          readOnly: true,
          description: 'The size of the disk in bytes. This field is read only.'
        },
        diskState: {
          description: 'The state of the snapshot.',
          type: 'string',
          readOnly: true,
          enum: [
            'Unattached',
            'Attached',
            'Reserved',
            'Frozen',
            'ActiveSAS',
            'ActiveSASFrozen',
            'ReadyToUpload',
            'ActiveUpload'
          ],
          'x-ms-enum': {
            name: 'DiskState',
            modelAsString: true,
            values: [
              {
                value: 'Unattached',
                description: 'The disk is not being used and can be attached to a VM.'
              },
              {
                value: 'Attached',
                description: 'The disk is currently attached to a running VM.'
              },
              {
                value: 'Reserved',
                description: 'The disk is attached to a stopped-deallocated VM.'
              },
              {
                value: 'Frozen',
                description: 'The disk is attached to a VM which is in hibernated state.'
              },
              {
                value: 'ActiveSAS',
                description: 'The disk currently has an Active SAS Uri associated with it.'
              },
              {
                value: 'ActiveSASFrozen',
                description: 'The disk is attached to a VM in hibernated state and has an active SAS URI associated with it.'
              },
              {
                value: 'ReadyToUpload',
                description: 'A disk is ready to be created by upload by requesting a write token.'
              },
              {
                value: 'ActiveUpload',
                description: 'A disk is created for upload and a write token has been issued for uploading to it.'
              }
            ]
          }
        },
        uniqueId: {
          type: 'string',
          readOnly: true,
          description: 'Unique Guid identifying the resource.'
        },
        encryptionSettingsCollection: {
          description: 'Encryption settings collection used be Azure Disk Encryption, can contain multiple encryption settings per disk or snapshot.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Set this flag to true and provide DiskEncryptionKey and optional KeyEncryptionKey to enable encryption. Set this flag to false and remove DiskEncryptionKey and KeyEncryptionKey to disable encryption. If EncryptionSettings is null in the request object, the existing settings remain unchanged.'
            },
            encryptionSettings: {
              type: 'array',
              items: {
                properties: {
                  diskEncryptionKey: {
                    description: 'Key Vault Secret Url and vault id of the disk encryption key',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      secretUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'secretUrl', 'sourceVault' ]
                  },
                  keyEncryptionKey: {
                    description: 'Key Vault Key Url and vault id of the key encryption key. KeyEncryptionKey is optional and when provided is used to unwrap the disk encryption key.',
                    properties: {
                      sourceVault: {
                        description: 'Resource id of the KeyVault containing the key or secret',
                        properties: {
                          id: {
                            type: 'string',
                            description: 'Resource Id'
                          }
                        }
                      },
                      keyUrl: {
                        type: 'string',
                        description: 'Url pointing to a key or secret in KeyVault'
                      }
                    },
                    required: [ 'keyUrl', 'sourceVault' ]
                  }
                },
                description: 'Encryption settings for one disk volume.'
              },
              'x-ms-identifiers': [ 'diskEncryptionKey/sourceVault/id' ],
              description: 'A collection of encryption settings, one for each disk volume.'
            },
            encryptionSettingsVersion: {
              type: 'string',
              description: "Describes what type of encryption is used for the disks. Once this field is set, it cannot be overwritten. '1.0' corresponds to Azure Disk Encryption with AAD app.'1.1' corresponds to Azure Disk Encryption."
            }
          },
          required: [ 'enabled' ]
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The disk provisioning state.'
        },
        incremental: {
          type: 'boolean',
          description: 'Whether a snapshot is incremental. Incremental snapshots on the same disk occupy less space than full snapshots and can be diffed.'
        },
        encryption: {
          description: 'Encryption property can be used to encrypt data at rest with customer managed keys or platform managed keys.',
          properties: {
            diskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set to use for enabling encryption at rest.'
            },
            type: {
              type: 'string',
              description: 'The type of key used to encrypt the data of the disk.',
              enum: [
                'EncryptionAtRestWithPlatformKey',
                'EncryptionAtRestWithCustomerKey',
                'EncryptionAtRestWithPlatformAndCustomerKeys'
              ],
              'x-ms-enum': {
                name: 'EncryptionType',
                modelAsString: true,
                values: [
                  {
                    value: 'EncryptionAtRestWithPlatformKey',
                    description: 'Disk is encrypted at rest with Platform managed key. It is the default encryption type. This is not a valid encryption type for disk encryption sets.'
                  },
                  {
                    value: 'EncryptionAtRestWithCustomerKey',
                    description: 'Disk is encrypted at rest with Customer managed key that can be changed and revoked by a customer.'
                  },
                  {
                    value: 'EncryptionAtRestWithPlatformAndCustomerKeys',
                    description: 'Disk is encrypted at rest with 2 layers of encryption. One of the keys is Customer managed and the other key is Platform managed.'
                  }
                ]
              }
            }
          }
        },
        networkAccessPolicy: {
          type: 'string',
          description: 'Policy for accessing the disk via network.',
          enum: [ 'AllowAll', 'AllowPrivate', 'DenyAll' ],
          'x-ms-enum': {
            name: 'NetworkAccessPolicy',
            modelAsString: true,
            values: [
              {
                value: 'AllowAll',
                description: 'The disk can be exported or uploaded to from any network.'
              },
              {
                value: 'AllowPrivate',
                description: "The disk can be exported or uploaded to using a DiskAccess resource's private endpoints."
              },
              {
                value: 'DenyAll',
                description: 'The disk cannot be exported.'
              }
            ]
          }
        },
        diskAccessId: {
          type: 'string',
          description: 'ARM id of the DiskAccess resource for using private endpoints on disks.'
        },
        securityProfile: {
          description: 'Contains the security related information for the resource.',
          properties: {
            securityType: {
              type: 'string',
              description: 'Specifies the SecurityType of the VM. Applicable for OS disks only.',
              enum: [
                'TrustedLaunch',
                'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithPlatformKey',
                'ConfidentialVM_DiskEncryptedWithCustomerKey'
              ],
              'x-ms-enum': {
                name: 'DiskSecurityTypes',
                modelAsString: true,
                values: [
                  {
                    value: 'TrustedLaunch',
                    description: 'Trusted Launch provides security features such as secure boot and virtual Trusted Platform Module (vTPM)'
                  },
                  {
                    value: 'ConfidentialVM_VMGuestStateOnlyEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with only VM guest state encrypted'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithPlatformKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a platform managed key'
                  },
                  {
                    value: 'ConfidentialVM_DiskEncryptedWithCustomerKey',
                    description: 'Indicates Confidential VM disk with both OS disk and VM guest state encrypted with a customer managed key'
                  }
                ]
              }
            },
            secureVMDiskEncryptionSetId: {
              type: 'string',
              description: 'ResourceId of the disk encryption set associated to Confidential VM supported disk encrypted with customer managed key'
            }
          }
        },
        supportsHibernation: {
          type: 'boolean',
          description: 'Indicates the OS on a snapshot supports hibernation.'
        },
        publicNetworkAccess: {
          type: 'string',
          description: 'Policy for controlling export on the disk.',
          enum: [ 'Enabled', 'Disabled' ],
          'x-ms-enum': {
            name: 'PublicNetworkAccess',
            modelAsString: true,
            values: [
              {
                value: 'Enabled',
                description: 'You can generate a SAS URI to access the underlying data of the disk publicly on the internet when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              },
              {
                value: 'Disabled',
                description: 'You cannot access the underlying data of the disk publicly on the internet even when NetworkAccessPolicy is set to AllowAll. You can access the data via the SAS URI only from your trusted Azure VNET when NetworkAccessPolicy is set to AllowPrivate.'
              }
            ]
          }
        },
        completionPercent: {
          type: 'number',
          description: 'Percentage complete for the background copy when a resource is created via the CopyStart operation.'
        },
        copyCompletionError: {
          description: 'Indicates the error details if the background copy of a resource created via the CopyStart operation fails.',
          type: 'object',
          properties: {
            errorCode: {
              type: 'string',
              description: 'Indicates the error code if the background copy of a resource created via the CopyStart operation fails.',
              enum: [ 'CopySourceNotFound' ],
              'x-ms-enum': {
                name: 'CopyCompletionErrorReason',
                modelAsString: true,
                values: [
                  {
                    value: 'CopySourceNotFound',
                    description: 'Indicates that the source snapshot was deleted while the background copy of the resource created via CopyStart operation was in progress.'
                  }
                ]
              }
            },
            errorMessage: {
              type: 'string',
              description: 'Indicates the error message if the background copy of a resource created via the CopyStart operation fails.'
            }
          },
          required: [ 'errorCode', 'errorMessage' ]
        },
        dataAccessAuthMode: {
          type: 'string',
          description: 'Additional authentication requirements when exporting or uploading to a disk or snapshot.',
          enum: [ 'AzureActiveDirectory', 'None' ],
          'x-ms-enum': {
            name: 'DataAccessAuthMode',
            modelAsString: true,
            values: [
              {
                value: 'AzureActiveDirectory',
                description: 'When export/upload URL is used, the system checks if the user has an identity in Azure Active Directory and has necessary permissions to export/upload the data. Please refer to aka.ms/DisksAzureADAuth.'
              },
              {
                value: 'None',
                description: 'No additional authentication would be performed when accessing export/upload URL.'
              }
            ]
          }
        }
      },
      required: [ 'creationData' ],
      description: 'Snapshot resource properties.'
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
  description: 'Snapshot resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-02</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/DiskRP/stable/2022-03-02/snapshot.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

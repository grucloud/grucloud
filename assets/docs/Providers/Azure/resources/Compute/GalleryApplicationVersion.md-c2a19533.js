// docs/Providers/Azure/resources/Compute/GalleryApplicationVersion.md
var frontmatter = {
	"id": "GalleryApplicationVersion",
	"title": "GalleryApplicationVersion"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a simple gallery Application Version.",
			"id": "create-or-update-a-simple-gallery-application-version",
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
var contentHtml = `<h1 id="gallery-application-version">GalleryApplicationVersion</h1>
<p>Provides a <strong>GalleryApplicationVersion</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-simple-gallery-application-version">Create or update a simple gallery Application Version.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;GalleryApplicationVersion&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myGalleryApplicationVersion&quot;,
    properties: () => ({
      location: &quot;West US&quot;,
      properties: {
        publishingProfile: {
          source: {
            mediaLink:
              &quot;https://mystorageaccount.blob.core.windows.net/mycontainer/package.zip?{sasKey}&quot;,
          },
          manageActions: {
            install:
              'powershell -command &quot;Expand-Archive -Path package.zip -DestinationPath C:\\\\package&quot;',
            remove: &quot;del C:\\\\package &quot;,
          },
          targetRegions: [
            {
              name: &quot;West US&quot;,
              regionalReplicaCount: 1,
              storageAccountType: &quot;Standard_LRS&quot;,
            },
          ],
          replicaCount: 1,
          endOfLifeDate: &quot;2019-07-01T07:00:00Z&quot;,
          storageAccountType: &quot;Standard_LRS&quot;,
        },
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      diskEncryptionSets: [&quot;myDiskEncryptionSet&quot;],
      gallery: &quot;myGallery&quot;,
      galleryApplication: &quot;myGalleryApplication&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"GalleryApplicationVersion"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myGalleryApplicationVersion"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"West US"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">publishingProfile</span>: {
          <span class="hljs-attr">source</span>: {
            <span class="hljs-attr">mediaLink</span>:
              <span class="hljs-string">"https://mystorageaccount.blob.core.windows.net/mycontainer/package.zip?{sasKey}"</span>,
          },
          <span class="hljs-attr">manageActions</span>: {
            <span class="hljs-attr">install</span>:
              <span class="hljs-string">'powershell -command "Expand-Archive -Path package.zip -DestinationPath C:\\\\package"'</span>,
            <span class="hljs-attr">remove</span>: <span class="hljs-string">"del C:\\\\package "</span>,
          },
          <span class="hljs-attr">targetRegions</span>: [
            {
              <span class="hljs-attr">name</span>: <span class="hljs-string">"West US"</span>,
              <span class="hljs-attr">regionalReplicaCount</span>: <span class="hljs-number">1</span>,
              <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
            },
          ],
          <span class="hljs-attr">replicaCount</span>: <span class="hljs-number">1</span>,
          <span class="hljs-attr">endOfLifeDate</span>: <span class="hljs-string">"2019-07-01T07:00:00Z"</span>,
          <span class="hljs-attr">storageAccountType</span>: <span class="hljs-string">"Standard_LRS"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">diskEncryptionSets</span>: [<span class="hljs-string">"myDiskEncryptionSet"</span>],
      <span class="hljs-attr">gallery</span>: <span class="hljs-string">"myGallery"</span>,
      <span class="hljs-attr">galleryApplication</span>: <span class="hljs-string">"myGalleryApplication"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/DiskEncryptionSet.md">DiskEncryptionSet</a></li>
<li><a href="../Compute/Gallery.md">Gallery</a></li>
<li><a href="../Compute/GalleryApplication.md">GalleryApplication</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        publishingProfile: {
          properties: {
            source: {
              properties: {
                mediaLink: {
                  type: 'string',
                  description: 'Required. The mediaLink of the artifact, must be a readable storage page blob.'
                },
                defaultConfigurationLink: {
                  type: 'string',
                  description: 'Optional. The defaultConfigurationLink of the artifact, must be a readable storage page blob.'
                }
              },
              required: [ 'mediaLink' ],
              description: 'The source image from which the Image Version is going to be created.'
            },
            manageActions: {
              properties: {
                install: {
                  type: 'string',
                  description: 'Required. The path and arguments to install the gallery application. This is limited to 4096 characters.'
                },
                remove: {
                  type: 'string',
                  description: 'Required. The path and arguments to remove the gallery application. This is limited to 4096 characters.'
                },
                update: {
                  type: 'string',
                  description: 'Optional. The path and arguments to update the gallery application. If not present, then update operation will invoke remove command on the previous version and install command on the current version of the gallery application. This is limited to 4096 characters.'
                }
              },
              required: [ 'install', 'remove' ]
            },
            settings: {
              type: 'object',
              properties: {
                packageFileName: {
                  type: 'string',
                  description: 'Optional. The name to assign the downloaded package file on the VM. This is limited to 4096 characters. If not specified, the package file will be named the same as the Gallery Application name.'
                },
                configFileName: {
                  type: 'string',
                  description: 'Optional. The name to assign the downloaded config file on the VM. This is limited to 4096 characters. If not specified, the config file will be named the Gallery Application name appended with &quot;_config&quot;.'
                }
              },
              description: 'Additional settings for the VM app that contains the target package and config file name when it is deployed to target VM or VM scale set.'
            },
            advancedSettings: {
              type: 'object',
              additionalProperties: { type: 'string' },
              description: 'Optional. Additional settings to pass to the vm-application-manager extension. For advanced use only.'
            },
            enableHealthCheck: {
              type: 'boolean',
              description: 'Optional. Whether or not this application reports health.'
            }
          },
          allOf: [
            {
              properties: {
                targetRegions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      regionalReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per region. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    },
                    required: [ 'name' ],
                    description: 'Describes the target region information.'
                  },
                  'x-ms-identifiers': [ 'name' ],
                  description: 'The target regions where the Image Version is going to be replicated to. This property is updatable.'
                },
                replicaCount: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.'
                },
                excludeFromLatest: {
                  type: 'boolean',
                  description: &quot;If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version.&quot;
                },
                publishedDate: {
                  readOnly: true,
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp for when the gallery image version is published.'
                },
                endOfLifeDate: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.'
                },
                storageAccountType: {
                  type: 'string',
                  description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                  enum: [ 'Standard_LRS', 'Standard_ZRS', 'Premium_LRS' ],
                  'x-ms-enum': { name: 'StorageAccountType', modelAsString: true }
                },
                replicationMode: {
                  type: 'string',
                  description: 'Optional parameter which specifies the mode to be used for replication. This property is not updatable.',
                  enum: [ 'Full', 'Shallow' ],
                  'x-ms-enum': { name: 'ReplicationMode', modelAsString: true }
                },
                targetExtendedLocations: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      extendedLocation: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          type: {
                            type: 'string',
                            enum: [ 'EdgeZone', 'Unknown' ],
                            'x-ms-enum': {
                              name: 'GalleryExtendedLocationType',
                              modelAsString: true
                            },
                            description: 'It is type of the extended location.'
                          }
                        },
                        description: 'The name of the extended location.'
                      },
                      extendedLocationReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per extended location. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    }
                  },
                  'x-ms-identifiers': [ 'name', 'extendedLocation/name' ],
                  description: 'The target extended locations where the Image Version is going to be replicated to. This property is updatable.'
                }
              },
              description: 'Describes the basic gallery artifact publishing profile.'
            }
          ],
          required: [ 'source' ],
          description: 'The publishing profile of a gallery image version.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          title: 'The current state of the gallery or gallery artifact.',
          description: 'The provisioning state, which only appears in the response.',
          enum: [
            'Creating',
            'Updating',
            'Failed',
            'Succeeded',
            'Deleting',
            'Migrating'
          ],
          'x-ms-enum': { name: 'GalleryProvisioningState', modelAsString: true }
        },
        replicationStatus: {
          readOnly: true,
          properties: {
            aggregatedState: {
              readOnly: true,
              type: 'string',
              description: 'This is the aggregated replication status based on all the regional replication status flags.',
              enum: [ 'Unknown', 'InProgress', 'Completed', 'Failed' ],
              'x-ms-enum': {
                name: 'AggregatedReplicationState',
                modelAsString: true
              }
            },
            summary: {
              readOnly: true,
              type: 'array',
              items: {
                properties: {
                  region: {
                    readOnly: true,
                    type: 'string',
                    description: 'The region to which the gallery image version is being replicated to.'
                  },
                  state: {
                    readOnly: true,
                    type: 'string',
                    description: 'This is the regional replication state.',
                    enum: [ 'Unknown', 'Replicating', 'Completed', 'Failed' ],
                    'x-ms-enum': { name: 'ReplicationState', modelAsString: true }
                  },
                  details: {
                    readOnly: true,
                    type: 'string',
                    description: 'The details of the replication status.'
                  },
                  progress: {
                    readOnly: true,
                    type: 'integer',
                    format: 'int32',
                    description: 'It indicates progress of the replication job.'
                  }
                },
                description: 'This is the regional replication status.'
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'This is a summary of replication status for each region.'
            }
          },
          description: 'This is the replication status of the gallery image version.'
        }
      },
      required: [ 'publishingProfile' ],
      description: 'Describes the properties of a gallery image version.'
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
  description: 'Specifies information about the gallery Application Version that you want to create or update.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      properties: {
        publishingProfile: {
          properties: {
            source: {
              properties: {
                mediaLink: {
                  type: 'string',
                  description: 'Required. The mediaLink of the artifact, must be a readable storage page blob.'
                },
                defaultConfigurationLink: {
                  type: 'string',
                  description: 'Optional. The defaultConfigurationLink of the artifact, must be a readable storage page blob.'
                }
              },
              required: [ 'mediaLink' ],
              description: 'The source image from which the Image Version is going to be created.'
            },
            manageActions: {
              properties: {
                install: {
                  type: 'string',
                  description: 'Required. The path and arguments to install the gallery application. This is limited to 4096 characters.'
                },
                remove: {
                  type: 'string',
                  description: 'Required. The path and arguments to remove the gallery application. This is limited to 4096 characters.'
                },
                update: {
                  type: 'string',
                  description: 'Optional. The path and arguments to update the gallery application. If not present, then update operation will invoke remove command on the previous version and install command on the current version of the gallery application. This is limited to 4096 characters.'
                }
              },
              required: [ 'install', 'remove' ]
            },
            settings: {
              type: 'object',
              properties: {
                packageFileName: {
                  type: 'string',
                  description: 'Optional. The name to assign the downloaded package file on the VM. This is limited to 4096 characters. If not specified, the package file will be named the same as the Gallery Application name.'
                },
                configFileName: {
                  type: 'string',
                  description: 'Optional. The name to assign the downloaded config file on the VM. This is limited to 4096 characters. If not specified, the config file will be named the Gallery Application name appended with "_config".'
                }
              },
              description: 'Additional settings for the VM app that contains the target package and config file name when it is deployed to target VM or VM scale set.'
            },
            advancedSettings: {
              type: 'object',
              additionalProperties: { type: 'string' },
              description: 'Optional. Additional settings to pass to the vm-application-manager extension. For advanced use only.'
            },
            enableHealthCheck: {
              type: 'boolean',
              description: 'Optional. Whether or not this application reports health.'
            }
          },
          allOf: [
            {
              properties: {
                targetRegions: {
                  type: 'array',
                  items: {
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      regionalReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per region. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    },
                    required: [ 'name' ],
                    description: 'Describes the target region information.'
                  },
                  'x-ms-identifiers': [ 'name' ],
                  description: 'The target regions where the Image Version is going to be replicated to. This property is updatable.'
                },
                replicaCount: {
                  type: 'integer',
                  format: 'int32',
                  description: 'The number of replicas of the Image Version to be created per region. This property would take effect for a region when regionalReplicaCount is not specified. This property is updatable.'
                },
                excludeFromLatest: {
                  type: 'boolean',
                  description: "If set to true, Virtual Machines deployed from the latest version of the Image Definition won't use this Image Version."
                },
                publishedDate: {
                  readOnly: true,
                  type: 'string',
                  format: 'date-time',
                  description: 'The timestamp for when the gallery image version is published.'
                },
                endOfLifeDate: {
                  type: 'string',
                  format: 'date-time',
                  description: 'The end of life date of the gallery image version. This property can be used for decommissioning purposes. This property is updatable.'
                },
                storageAccountType: {
                  type: 'string',
                  description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                  enum: [ 'Standard_LRS', 'Standard_ZRS', 'Premium_LRS' ],
                  'x-ms-enum': { name: 'StorageAccountType', modelAsString: true }
                },
                replicationMode: {
                  type: 'string',
                  description: 'Optional parameter which specifies the mode to be used for replication. This property is not updatable.',
                  enum: [ 'Full', 'Shallow' ],
                  'x-ms-enum': { name: 'ReplicationMode', modelAsString: true }
                },
                targetExtendedLocations: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      name: {
                        type: 'string',
                        description: 'The name of the region.'
                      },
                      extendedLocation: {
                        type: 'object',
                        properties: {
                          name: { type: 'string' },
                          type: {
                            type: 'string',
                            enum: [ 'EdgeZone', 'Unknown' ],
                            'x-ms-enum': {
                              name: 'GalleryExtendedLocationType',
                              modelAsString: true
                            },
                            description: 'It is type of the extended location.'
                          }
                        },
                        description: 'The name of the extended location.'
                      },
                      extendedLocationReplicaCount: {
                        type: 'integer',
                        format: 'int32',
                        description: 'The number of replicas of the Image Version to be created per extended location. This property is updatable.'
                      },
                      storageAccountType: {
                        type: 'string',
                        description: 'Specifies the storage account type to be used to store the image. This property is not updatable.',
                        enum: [
                          'Standard_LRS',
                          'Standard_ZRS',
                          'Premium_LRS'
                        ],
                        'x-ms-enum': {
                          name: 'StorageAccountType',
                          modelAsString: true
                        }
                      },
                      encryption: {
                        properties: {
                          osDiskImage: {
                            type: 'object',
                            properties: {
                              securityProfile: {
                                type: 'object',
                                description: 'This property specifies the security profile of an OS disk image.',
                                properties: {
                                  confidentialVMEncryptionType: {
                                    type: 'string',
                                    description: 'confidential VM encryption types',
                                    enum: [
                                      'EncryptedVMGuestStateOnlyWithPmk',
                                      'EncryptedWithPmk',
                                      'EncryptedWithCmk'
                                    ],
                                    'x-ms-enum': {
                                      name: 'ConfidentialVMEncryptionType',
                                      modelAsString: true
                                    }
                                  },
                                  secureVMDiskEncryptionSetId: {
                                    type: 'string',
                                    description: 'secure VM disk encryption set id'
                                  }
                                }
                              }
                            },
                            allOf: [
                              {
                                properties: {
                                  diskEncryptionSetId: {
                                    type: 'string',
                                    description: 'A relative URI containing the resource ID of the disk encryption set.'
                                  }
                                },
                                description: 'This is the disk image encryption base class.'
                              }
                            ],
                            description: 'Contains encryption settings for an OS disk image.'
                          },
                          dataDiskImages: {
                            type: 'array',
                            items: {
                              properties: {
                                lun: {
                                  type: 'integer',
                                  format: 'int32',
                                  description: 'This property specifies the logical unit number of the data disk. This value is used to identify data disks within the Virtual Machine and therefore must be unique for each data disk attached to the Virtual Machine.'
                                }
                              },
                              allOf: [
                                {
                                  properties: {
                                    diskEncryptionSetId: {
                                      type: 'string',
                                      description: 'A relative URI containing the resource ID of the disk encryption set.'
                                    }
                                  },
                                  description: 'This is the disk image encryption base class.'
                                }
                              ],
                              required: [ 'lun' ],
                              description: 'Contains encryption settings for a data disk image.'
                            },
                            'x-ms-identifiers': [ 'lun' ],
                            description: 'A list of encryption specifications for data disk images.'
                          }
                        },
                        description: 'Optional. Allows users to provide customer managed keys for encrypting the OS and data disks in the gallery artifact.'
                      }
                    }
                  },
                  'x-ms-identifiers': [ 'name', 'extendedLocation/name' ],
                  description: 'The target extended locations where the Image Version is going to be replicated to. This property is updatable.'
                }
              },
              description: 'Describes the basic gallery artifact publishing profile.'
            }
          ],
          required: [ 'source' ],
          description: 'The publishing profile of a gallery image version.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          title: 'The current state of the gallery or gallery artifact.',
          description: 'The provisioning state, which only appears in the response.',
          enum: [
            'Creating',
            'Updating',
            'Failed',
            'Succeeded',
            'Deleting',
            'Migrating'
          ],
          'x-ms-enum': { name: 'GalleryProvisioningState', modelAsString: true }
        },
        replicationStatus: {
          readOnly: true,
          properties: {
            aggregatedState: {
              readOnly: true,
              type: 'string',
              description: 'This is the aggregated replication status based on all the regional replication status flags.',
              enum: [ 'Unknown', 'InProgress', 'Completed', 'Failed' ],
              'x-ms-enum': {
                name: 'AggregatedReplicationState',
                modelAsString: true
              }
            },
            summary: {
              readOnly: true,
              type: 'array',
              items: {
                properties: {
                  region: {
                    readOnly: true,
                    type: 'string',
                    description: 'The region to which the gallery image version is being replicated to.'
                  },
                  state: {
                    readOnly: true,
                    type: 'string',
                    description: 'This is the regional replication state.',
                    enum: [ 'Unknown', 'Replicating', 'Completed', 'Failed' ],
                    'x-ms-enum': { name: 'ReplicationState', modelAsString: true }
                  },
                  details: {
                    readOnly: true,
                    type: 'string',
                    description: 'The details of the replication status.'
                  },
                  progress: {
                    readOnly: true,
                    type: 'integer',
                    format: 'int32',
                    description: 'It indicates progress of the replication job.'
                  }
                },
                description: 'This is the regional replication status.'
              },
              'x-ms-identifiers': [ 'region' ],
              description: 'This is a summary of replication status for each region.'
            }
          },
          description: 'This is the replication status of the gallery image version.'
        }
      },
      required: [ 'publishingProfile' ],
      description: 'Describes the properties of a gallery image version.'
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
  description: 'Specifies information about the gallery Application Version that you want to create or update.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-01-03</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/GalleryRP/stable/2022-01-03/gallery.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

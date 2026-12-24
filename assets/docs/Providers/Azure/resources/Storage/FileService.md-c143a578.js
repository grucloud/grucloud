// docs/Providers/Azure/resources/Storage/FileService.md
var frontmatter = {
	"id": "FileService",
	"title": "FileService"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "PutFileServices",
				"id": "put-file-services",
				"level": 3,
				"children": []
			},
			{
				"value": "PutFileServices_EnableSMBMultichannel",
				"id": "put-file-services-enable-smb-multichannel",
				"level": 3,
				"children": []
			},
			{
				"value": "PutFileServices_EnableSecureSmbFeatures",
				"id": "put-file-services-enable-secure-smb-features",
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
var contentHtml = `<h1 id="file-service">FileService</h1>
<p>Provides a <strong>FileService</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-file-services">PutFileServices</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileService&quot;,
    properties: () => ({
      properties: {
        cors: {
          corsRules: [
            {
              allowedOrigins: [
                &quot;http://www.contoso.com&quot;,
                &quot;http://www.fabrikam.com&quot;,
              ],
              allowedMethods: [
                &quot;GET&quot;,
                &quot;HEAD&quot;,
                &quot;POST&quot;,
                &quot;OPTIONS&quot;,
                &quot;MERGE&quot;,
                &quot;PUT&quot;,
              ],
              maxAgeInSeconds: 100,
              exposedHeaders: [&quot;x-ms-meta-*&quot;],
              allowedHeaders: [
                &quot;x-ms-meta-abc&quot;,
                &quot;x-ms-meta-data*&quot;,
                &quot;x-ms-meta-target*&quot;,
              ],
            },
            {
              allowedOrigins: [&quot;*&quot;],
              allowedMethods: [&quot;GET&quot;],
              maxAgeInSeconds: 2,
              exposedHeaders: [&quot;*&quot;],
              allowedHeaders: [&quot;*&quot;],
            },
            {
              allowedOrigins: [
                &quot;http://www.abc23.com&quot;,
                &quot;https://www.fabrikam.com/*&quot;,
              ],
              allowedMethods: [&quot;GET&quot;, &quot;PUT&quot;],
              maxAgeInSeconds: 2000,
              exposedHeaders: [
                &quot;x-ms-meta-abc&quot;,
                &quot;x-ms-meta-data*&quot;,
                &quot;x-ms-meta-target*&quot;,
              ],
              allowedHeaders: [&quot;x-ms-meta-12345675754564*&quot;],
            },
          ],
        },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">cors</span>: {
          <span class="hljs-attr">corsRules</span>: [
            {
              <span class="hljs-attr">allowedOrigins</span>: [
                <span class="hljs-string">"http://www.contoso.com"</span>,
                <span class="hljs-string">"http://www.fabrikam.com"</span>,
              ],
              <span class="hljs-attr">allowedMethods</span>: [
                <span class="hljs-string">"GET"</span>,
                <span class="hljs-string">"HEAD"</span>,
                <span class="hljs-string">"POST"</span>,
                <span class="hljs-string">"OPTIONS"</span>,
                <span class="hljs-string">"MERGE"</span>,
                <span class="hljs-string">"PUT"</span>,
              ],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">100</span>,
              <span class="hljs-attr">exposedHeaders</span>: [<span class="hljs-string">"x-ms-meta-*"</span>],
              <span class="hljs-attr">allowedHeaders</span>: [
                <span class="hljs-string">"x-ms-meta-abc"</span>,
                <span class="hljs-string">"x-ms-meta-data*"</span>,
                <span class="hljs-string">"x-ms-meta-target*"</span>,
              ],
            },
            {
              <span class="hljs-attr">allowedOrigins</span>: [<span class="hljs-string">"*"</span>],
              <span class="hljs-attr">allowedMethods</span>: [<span class="hljs-string">"GET"</span>],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">2</span>,
              <span class="hljs-attr">exposedHeaders</span>: [<span class="hljs-string">"*"</span>],
              <span class="hljs-attr">allowedHeaders</span>: [<span class="hljs-string">"*"</span>],
            },
            {
              <span class="hljs-attr">allowedOrigins</span>: [
                <span class="hljs-string">"http://www.abc23.com"</span>,
                <span class="hljs-string">"https://www.fabrikam.com/*"</span>,
              ],
              <span class="hljs-attr">allowedMethods</span>: [<span class="hljs-string">"GET"</span>, <span class="hljs-string">"PUT"</span>],
              <span class="hljs-attr">maxAgeInSeconds</span>: <span class="hljs-number">2000</span>,
              <span class="hljs-attr">exposedHeaders</span>: [
                <span class="hljs-string">"x-ms-meta-abc"</span>,
                <span class="hljs-string">"x-ms-meta-data*"</span>,
                <span class="hljs-string">"x-ms-meta-target*"</span>,
              ],
              <span class="hljs-attr">allowedHeaders</span>: [<span class="hljs-string">"x-ms-meta-12345675754564*"</span>],
            },
          ],
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="put-file-services-enable-smb-multichannel">PutFileServices_EnableSMBMultichannel</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileService&quot;,
    properties: () => ({
      properties: {
        protocolSettings: { smb: { multichannel: { enabled: true } } },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">protocolSettings</span>: { <span class="hljs-attr">smb</span>: { <span class="hljs-attr">multichannel</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span> } } },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="put-file-services-enable-secure-smb-features">PutFileServices_EnableSecureSmbFeatures</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FileService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myFileService&quot;,
    properties: () => ({
      properties: {
        protocolSettings: {
          smb: {
            versions: &quot;SMB2.1;SMB3.0;SMB3.1.1&quot;,
            authenticationMethods: &quot;NTLMv2;Kerberos&quot;,
            kerberosTicketEncryption: &quot;RC4-HMAC;AES-256&quot;,
            channelEncryption: &quot;AES-128-CCM;AES-128-GCM;AES-256-GCM&quot;,
          },
        },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FileService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFileService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">protocolSettings</span>: {
          <span class="hljs-attr">smb</span>: {
            <span class="hljs-attr">versions</span>: <span class="hljs-string">"SMB2.1;SMB3.0;SMB3.1.1"</span>,
            <span class="hljs-attr">authenticationMethods</span>: <span class="hljs-string">"NTLMv2;Kerberos"</span>,
            <span class="hljs-attr">kerberosTicketEncryption</span>: <span class="hljs-string">"RC4-HMAC;AES-256"</span>,
            <span class="hljs-attr">channelEncryption</span>: <span class="hljs-string">"AES-128-CCM;AES-128-GCM;AES-256-GCM"</span>,
          },
        },
      },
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
      properties: {
        cors: {
          description: 'Specifies CORS rules for the File service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the File service.',
          properties: {
            corsRules: {
              type: 'array',
              items: {
                description: 'Specifies a CORS rule for the Blob service. ',
                properties: {
                  allowedOrigins: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or &quot;*&quot; to allow all domains'
                  },
                  allowedMethods: {
                    type: 'array',
                    items: {
                      type: 'string',
                      enum: [
                        'DELETE', 'GET',
                        'HEAD',   'MERGE',
                        'POST',   'OPTIONS',
                        'PUT',    'PATCH'
                      ],
                      'x-ms-enum': { name: 'AllowedMethods', modelAsString: true }
                    },
                    description: 'Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.'
                  },
                  maxAgeInSeconds: {
                    type: 'integer',
                    description: 'Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.'
                  },
                  exposedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of response headers to expose to CORS clients.'
                  },
                  allowedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.'
                  }
                },
                required: [
                  'allowedOrigins',
                  'allowedMethods',
                  'maxAgeInSeconds',
                  'exposedHeaders',
                  'allowedHeaders'
                ]
              },
              description: 'The List of CORS rules. You can include up to five CorsRule elements in the request. '
            }
          }
        },
        shareDeleteRetentionPolicy: {
          description: 'The file service properties for share soft delete.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates whether DeleteRetentionPolicy is enabled.'
            },
            days: {
              type: 'integer',
              minimum: 1,
              maximum: 365,
              description: 'Indicates the number of days that the deleted item should be retained. The minimum specified value can be 1 and the maximum value can be 365.'
            },
            allowPermanentDelete: {
              type: 'boolean',
              description: 'This property when set to true allows deletion of the soft deleted blob versions and snapshots. This property cannot be used blob restore policy. This property only applies to blob service and does not apply to containers or file share.'
            }
          }
        },
        protocolSettings: {
          description: 'Protocol settings for file service',
          properties: {
            smb: {
              description: 'Setting for SMB protocol',
              properties: {
                multichannel: {
                  description: 'Multichannel setting. Applies to Premium FileStorage only.',
                  properties: {
                    enabled: {
                      type: 'boolean',
                      description: 'Indicates whether multichannel is enabled'
                    }
                  }
                },
                versions: {
                  type: 'string',
                  description: &quot;SMB protocol versions supported by server. Valid values are SMB2.1, SMB3.0, SMB3.1.1. Should be passed as a string with delimiter ';'.&quot;
                },
                authenticationMethods: {
                  type: 'string',
                  description: &quot;SMB authentication methods supported by server. Valid values are NTLMv2, Kerberos. Should be passed as a string with delimiter ';'.&quot;
                },
                kerberosTicketEncryption: {
                  type: 'string',
                  description: &quot;Kerberos ticket encryption supported by server. Valid values are RC4-HMAC, AES-256. Should be passed as a string with delimiter ';'&quot;
                },
                channelEncryption: {
                  type: 'string',
                  description: &quot;SMB channel encryption supported by server. Valid values are AES-128-CCM, AES-128-GCM, AES-256-GCM. Should be passed as a string with delimiter ';'.&quot;
                }
              }
            }
          }
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'FileServiceProperties',
      description: 'The properties of File services in storage account.'
    },
    sku: {
      readOnly: true,
      description: 'Sku name and tier.',
      properties: {
        name: {
          type: 'string',
          description: 'The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType.',
          enum: [
            'Standard_LRS',
            'Standard_GRS',
            'Standard_RAGRS',
            'Standard_ZRS',
            'Premium_LRS',
            'Premium_ZRS',
            'Standard_GZRS',
            'Standard_RAGZRS'
          ],
          'x-ms-enum': { name: 'SkuName', modelAsString: true }
        },
        tier: {
          readOnly: true,
          type: 'string',
          description: 'The SKU tier. This is based on the SKU name.',
          enum: [ 'Standard', 'Premium' ],
          'x-ms-enum': { name: 'SkuTier', modelAsString: false }
        }
      },
      required: [ 'name' ]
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
  ],
  description: 'The properties of File services in storage account.'
}
" style="position: relative;">{
  properties: {
    properties: {
      properties: {
        cors: {
          description: 'Specifies CORS rules for the File service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the File service.',
          properties: {
            corsRules: {
              type: 'array',
              items: {
                description: 'Specifies a CORS rule for the Blob service. ',
                properties: {
                  allowedOrigins: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of origin domains that will be allowed via CORS, or "*" to allow all domains'
                  },
                  allowedMethods: {
                    type: 'array',
                    items: {
                      type: 'string',
                      enum: [
                        'DELETE', 'GET',
                        'HEAD',   'MERGE',
                        'POST',   'OPTIONS',
                        'PUT',    'PATCH'
                      ],
                      'x-ms-enum': { name: 'AllowedMethods', modelAsString: true }
                    },
                    description: 'Required if CorsRule element is present. A list of HTTP methods that are allowed to be executed by the origin.'
                  },
                  maxAgeInSeconds: {
                    type: 'integer',
                    description: 'Required if CorsRule element is present. The number of seconds that the client/browser should cache a preflight response.'
                  },
                  exposedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of response headers to expose to CORS clients.'
                  },
                  allowedHeaders: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Required if CorsRule element is present. A list of headers allowed to be part of the cross-origin request.'
                  }
                },
                required: [
                  'allowedOrigins',
                  'allowedMethods',
                  'maxAgeInSeconds',
                  'exposedHeaders',
                  'allowedHeaders'
                ]
              },
              description: 'The List of CORS rules. You can include up to five CorsRule elements in the request. '
            }
          }
        },
        shareDeleteRetentionPolicy: {
          description: 'The file service properties for share soft delete.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates whether DeleteRetentionPolicy is enabled.'
            },
            days: {
              type: 'integer',
              minimum: 1,
              maximum: 365,
              description: 'Indicates the number of days that the deleted item should be retained. The minimum specified value can be 1 and the maximum value can be 365.'
            },
            allowPermanentDelete: {
              type: 'boolean',
              description: 'This property when set to true allows deletion of the soft deleted blob versions and snapshots. This property cannot be used blob restore policy. This property only applies to blob service and does not apply to containers or file share.'
            }
          }
        },
        protocolSettings: {
          description: 'Protocol settings for file service',
          properties: {
            smb: {
              description: 'Setting for SMB protocol',
              properties: {
                multichannel: {
                  description: 'Multichannel setting. Applies to Premium FileStorage only.',
                  properties: {
                    enabled: {
                      type: 'boolean',
                      description: 'Indicates whether multichannel is enabled'
                    }
                  }
                },
                versions: {
                  type: 'string',
                  description: "SMB protocol versions supported by server. Valid values are SMB2.1, SMB3.0, SMB3.1.1. Should be passed as a string with delimiter ';'."
                },
                authenticationMethods: {
                  type: 'string',
                  description: "SMB authentication methods supported by server. Valid values are NTLMv2, Kerberos. Should be passed as a string with delimiter ';'."
                },
                kerberosTicketEncryption: {
                  type: 'string',
                  description: "Kerberos ticket encryption supported by server. Valid values are RC4-HMAC, AES-256. Should be passed as a string with delimiter ';'"
                },
                channelEncryption: {
                  type: 'string',
                  description: "SMB channel encryption supported by server. Valid values are AES-128-CCM, AES-128-GCM, AES-256-GCM. Should be passed as a string with delimiter ';'."
                }
              }
            }
          }
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'FileServiceProperties',
      description: 'The properties of File services in storage account.'
    },
    sku: {
      readOnly: true,
      description: 'Sku name and tier.',
      properties: {
        name: {
          type: 'string',
          description: 'The SKU name. Required for account creation; optional for update. Note that in older versions, SKU name was called accountType.',
          enum: [
            'Standard_LRS',
            'Standard_GRS',
            'Standard_RAGRS',
            'Standard_ZRS',
            'Premium_LRS',
            'Premium_ZRS',
            'Standard_GZRS',
            'Standard_RAGZRS'
          ],
          'x-ms-enum': { name: 'SkuName', modelAsString: true }
        },
        tier: {
          readOnly: true,
          type: 'string',
          description: 'The SKU tier. This is based on the SKU name.',
          enum: [ 'Standard', 'Premium' ],
          'x-ms-enum': { name: 'SkuTier', modelAsString: false }
        }
      },
      required: [ 'name' ]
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
  ],
  description: 'The properties of File services in storage account.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/file.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

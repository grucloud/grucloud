// docs/Providers/Azure/resources/Storage/BlobService.md
var frontmatter = {
	"id": "BlobService",
	"title": "BlobService"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [
			{
				"value": "PutBlobServices",
				"id": "put-blob-services",
				"level": 3,
				"children": []
			},
			{
				"value": "BlobServicesPutLastAccessTimeBasedTracking",
				"id": "blob-services-put-last-access-time-based-tracking",
				"level": 3,
				"children": []
			},
			{
				"value": "BlobServicesPutAllowPermanentDelete",
				"id": "blob-services-put-allow-permanent-delete",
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
var contentHtml = `<h1 id="blob-service">BlobService</h1>
<p>Provides a <strong>BlobService</strong> from the <strong>Storage</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="put-blob-services">PutBlobServices</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobService&quot;,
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
                &quot;x -ms-meta-target*&quot;,
              ],
              allowedHeaders: [&quot;x-ms-meta-12345675754564*&quot;],
            },
          ],
        },
        defaultServiceVersion: &quot;2017-07-29&quot;,
        deleteRetentionPolicy: { enabled: true, days: 300 },
        isVersioningEnabled: true,
        changeFeed: { enabled: true, retentionInDays: 7 },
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobService"</span>,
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
                <span class="hljs-string">"x -ms-meta-target*"</span>,
              ],
              <span class="hljs-attr">allowedHeaders</span>: [<span class="hljs-string">"x-ms-meta-12345675754564*"</span>],
            },
          ],
        },
        <span class="hljs-attr">defaultServiceVersion</span>: <span class="hljs-string">"2017-07-29"</span>,
        <span class="hljs-attr">deleteRetentionPolicy</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">days</span>: <span class="hljs-number">300</span> },
        <span class="hljs-attr">isVersioningEnabled</span>: <span class="hljs-literal">true</span>,
        <span class="hljs-attr">changeFeed</span>: { <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">retentionInDays</span>: <span class="hljs-number">7</span> },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">account</span>: <span class="hljs-string">"myStorageAccount"</span>,
    }),
  },
];

</code></pre>
<h3 id="blob-services-put-last-access-time-based-tracking">BlobServicesPutLastAccessTimeBasedTracking</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobService&quot;,
    properties: () => ({
      properties: {
        lastAccessTimeTrackingPolicy: {
          enable: true,
          name: &quot;AccessTimeTracking&quot;,
          trackingGranularityInDays: 1,
          blobType: [&quot;blockBlob&quot;],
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">lastAccessTimeTrackingPolicy</span>: {
          <span class="hljs-attr">enable</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">name</span>: <span class="hljs-string">"AccessTimeTracking"</span>,
          <span class="hljs-attr">trackingGranularityInDays</span>: <span class="hljs-number">1</span>,
          <span class="hljs-attr">blobType</span>: [<span class="hljs-string">"blockBlob"</span>],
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
<h3 id="blob-services-put-allow-permanent-delete">BlobServicesPutAllowPermanentDelete</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;BlobService&quot;,
    group: &quot;Storage&quot;,
    name: &quot;myBlobService&quot;,
    properties: () => ({
      properties: {
        deleteRetentionPolicy: {
          enabled: true,
          days: 300,
          allowPermanentDelete: true,
        },
        isVersioningEnabled: true,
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
    <span class="hljs-attr">type</span>: <span class="hljs-string">"BlobService"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Storage"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myBlobService"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">deleteRetentionPolicy</span>: {
          <span class="hljs-attr">enabled</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">days</span>: <span class="hljs-number">300</span>,
          <span class="hljs-attr">allowPermanentDelete</span>: <span class="hljs-literal">true</span>,
        },
        <span class="hljs-attr">isVersioningEnabled</span>: <span class="hljs-literal">true</span>,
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
          description: 'Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.',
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
        defaultServiceVersion: {
          type: 'string',
          description: 'DefaultServiceVersion indicates the default version to use for requests to the Blob service if an incoming request’s version is not specified. Possible values include version 2008-10-27 and all more recent versions.'
        },
        deleteRetentionPolicy: {
          description: 'The blob service properties for blob soft delete.',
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
        isVersioningEnabled: {
          type: 'boolean',
          description: 'Versioning is enabled if set to true.'
        },
        automaticSnapshotPolicyEnabled: {
          type: 'boolean',
          description: 'Deprecated in favor of isVersioningEnabled property.'
        },
        changeFeed: {
          description: 'The blob service properties for change feed events.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates whether change feed event logging is enabled for the Blob service.'
            },
            retentionInDays: {
              type: 'integer',
              minimum: 1,
              maximum: 146000,
              format: 'int32',
              description: 'Indicates the duration of changeFeed retention in days. Minimum value is 1 day and maximum value is 146000 days (400 years). A null value indicates an infinite retention of the change feed.'
            }
          }
        },
        restorePolicy: {
          description: 'The blob service properties for blob restore policy.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Blob restore is enabled if set to true.'
            },
            days: {
              type: 'integer',
              minimum: 1,
              maximum: 365,
              description: 'how long this blob can be restored. It should be great than zero and less than DeleteRetentionPolicy.days.'
            },
            lastEnabledTime: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Deprecated in favor of minRestoreTime property.'
            },
            minRestoreTime: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Returns the minimum date and time that the restore can be started.'
            }
          },
          required: [ 'enabled' ]
        },
        containerDeleteRetentionPolicy: {
          description: 'The blob service properties for container soft delete.',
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
        lastAccessTimeTrackingPolicy: {
          description: 'The blob service property to configure last access time based tracking policy.',
          properties: {
            enable: {
              type: 'boolean',
              description: 'When set to true last access time based tracking is enabled.'
            },
            name: {
              type: 'string',
              description: 'Name of the policy. The valid value is AccessTimeTracking. This field is currently read only',
              enum: [ 'AccessTimeTracking' ],
              'x-ms-enum': { name: 'name', modelAsString: true }
            },
            trackingGranularityInDays: {
              type: 'integer',
              format: 'int32',
              description: 'The field specifies blob object tracking granularity in days, typically how often the blob object should be tracked.This field is currently read only with value as 1'
            },
            blobType: {
              type: 'array',
              items: { type: 'string' },
              description: 'An array of predefined supported blob types. Only blockBlob is the supported value. This field is currently read only'
            }
          },
          required: [ 'enable' ]
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'BlobServiceProperties',
      description: 'The properties of a storage account’s Blob service.'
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
  description: 'The properties of a storage account’s Blob service.'
}
" style="position: relative;">{
  properties: {
    properties: {
      properties: {
        cors: {
          description: 'Specifies CORS rules for the Blob service. You can include up to five CorsRule elements in the request. If no CorsRule elements are included in the request body, all CORS rules will be deleted, and CORS will be disabled for the Blob service.',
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
        defaultServiceVersion: {
          type: 'string',
          description: 'DefaultServiceVersion indicates the default version to use for requests to the Blob service if an incoming request’s version is not specified. Possible values include version 2008-10-27 and all more recent versions.'
        },
        deleteRetentionPolicy: {
          description: 'The blob service properties for blob soft delete.',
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
        isVersioningEnabled: {
          type: 'boolean',
          description: 'Versioning is enabled if set to true.'
        },
        automaticSnapshotPolicyEnabled: {
          type: 'boolean',
          description: 'Deprecated in favor of isVersioningEnabled property.'
        },
        changeFeed: {
          description: 'The blob service properties for change feed events.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Indicates whether change feed event logging is enabled for the Blob service.'
            },
            retentionInDays: {
              type: 'integer',
              minimum: 1,
              maximum: 146000,
              format: 'int32',
              description: 'Indicates the duration of changeFeed retention in days. Minimum value is 1 day and maximum value is 146000 days (400 years). A null value indicates an infinite retention of the change feed.'
            }
          }
        },
        restorePolicy: {
          description: 'The blob service properties for blob restore policy.',
          properties: {
            enabled: {
              type: 'boolean',
              description: 'Blob restore is enabled if set to true.'
            },
            days: {
              type: 'integer',
              minimum: 1,
              maximum: 365,
              description: 'how long this blob can be restored. It should be great than zero and less than DeleteRetentionPolicy.days.'
            },
            lastEnabledTime: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Deprecated in favor of minRestoreTime property.'
            },
            minRestoreTime: {
              type: 'string',
              format: 'date-time',
              readOnly: true,
              description: 'Returns the minimum date and time that the restore can be started.'
            }
          },
          required: [ 'enabled' ]
        },
        containerDeleteRetentionPolicy: {
          description: 'The blob service properties for container soft delete.',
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
        lastAccessTimeTrackingPolicy: {
          description: 'The blob service property to configure last access time based tracking policy.',
          properties: {
            enable: {
              type: 'boolean',
              description: 'When set to true last access time based tracking is enabled.'
            },
            name: {
              type: 'string',
              description: 'Name of the policy. The valid value is AccessTimeTracking. This field is currently read only',
              enum: [ 'AccessTimeTracking' ],
              'x-ms-enum': { name: 'name', modelAsString: true }
            },
            trackingGranularityInDays: {
              type: 'integer',
              format: 'int32',
              description: 'The field specifies blob object tracking granularity in days, typically how often the blob object should be tracked.This field is currently read only with value as 1'
            },
            blobType: {
              type: 'array',
              items: { type: 'string' },
              description: 'An array of predefined supported blob types. Only blockBlob is the supported value. This field is currently read only'
            }
          },
          required: [ 'enable' ]
        }
      },
      'x-ms-client-flatten': true,
      'x-ms-client-name': 'BlobServiceProperties',
      description: 'The properties of a storage account’s Blob service.'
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
  description: 'The properties of a storage account’s Blob service.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-05-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/storage/resource-manager/Microsoft.Storage/stable/2022-05-01/blob.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

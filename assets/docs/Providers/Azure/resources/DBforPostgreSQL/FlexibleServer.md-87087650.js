// docs/Providers/Azure/resources/DBforPostgreSQL/FlexibleServer.md
var frontmatter = {
	"id": "FlexibleServer",
	"title": "FlexibleServer"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create a new server",
			"id": "create-a-new-server",
			"level": 3,
			"children": []
		}, {
			"value": "Create a database as a point in time restore",
			"id": "create-a-database-as-a-point-in-time-restore",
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
var contentHtml = `<h1 id="flexible-server">FlexibleServer</h1>
<p>Provides a <strong>FlexibleServer</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-new-server">Create a new server</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlexibleServer&quot;,
    group: &quot;DBforPostgreSQL&quot;,
    name: &quot;myFlexibleServer&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      sku: { tier: &quot;GeneralPurpose&quot;, name: &quot;Standard_D4s_v3&quot; },
      properties: {
        administratorLogin: &quot;cloudsa&quot;,
        administratorLoginPassword: &quot;password&quot;,
        version: &quot;12&quot;,
        availabilityZone: &quot;1&quot;,
        createMode: &quot;Create&quot;,
        storage: { storageSizeGB: 512 },
        backup: { backupRetentionDays: 7, geoRedundantBackup: &quot;Disabled&quot; },
        network: {
          delegatedSubnetResourceId:
            &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/test-vnet-subnet&quot;,
          privateDnsZoneArmResourceId:
            &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourcegroups/testrg/providers/Microsoft.Network/privateDnsZones/test-private-dns-zone.postgres.database.azure.com&quot;,
        },
        highAvailability: { mode: &quot;ZoneRedundant&quot; },
      },
      tags: { ElasticServer: &quot;1&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      subnet: &quot;mySubnet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlexibleServer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DBforPostgreSQL"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFlexibleServer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">tier</span>: <span class="hljs-string">"GeneralPurpose"</span>, <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_D4s_v3"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">administratorLogin</span>: <span class="hljs-string">"cloudsa"</span>,
        <span class="hljs-attr">administratorLoginPassword</span>: <span class="hljs-string">"password"</span>,
        <span class="hljs-attr">version</span>: <span class="hljs-string">"12"</span>,
        <span class="hljs-attr">availabilityZone</span>: <span class="hljs-string">"1"</span>,
        <span class="hljs-attr">createMode</span>: <span class="hljs-string">"Create"</span>,
        <span class="hljs-attr">storage</span>: { <span class="hljs-attr">storageSizeGB</span>: <span class="hljs-number">512</span> },
        <span class="hljs-attr">backup</span>: { <span class="hljs-attr">backupRetentionDays</span>: <span class="hljs-number">7</span>, <span class="hljs-attr">geoRedundantBackup</span>: <span class="hljs-string">"Disabled"</span> },
        <span class="hljs-attr">network</span>: {
          <span class="hljs-attr">delegatedSubnetResourceId</span>:
            <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.Network/virtualNetworks/test-vnet/subnets/test-vnet-subnet"</span>,
          <span class="hljs-attr">privateDnsZoneArmResourceId</span>:
            <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourcegroups/testrg/providers/Microsoft.Network/privateDnsZones/test-private-dns-zone.postgres.database.azure.com"</span>,
        },
        <span class="hljs-attr">highAvailability</span>: { <span class="hljs-attr">mode</span>: <span class="hljs-string">"ZoneRedundant"</span> },
      },
      <span class="hljs-attr">tags</span>: { <span class="hljs-title class_">ElasticServer</span>: <span class="hljs-string">"1"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"mySubnet"</span>,
    }),
  },
];

</code></pre>
<h3 id="create-a-database-as-a-point-in-time-restore">Create a database as a point in time restore</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;FlexibleServer&quot;,
    group: &quot;DBforPostgreSQL&quot;,
    name: &quot;myFlexibleServer&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      properties: {
        createMode: &quot;PointInTimeRestore&quot;,
        sourceServerResourceId:
          &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBforPostgreSQL/flexibleServers/sourcepgservername&quot;,
        pointInTimeUTC: &quot;2021-06-27T00:04:59.4078005+00:00&quot;,
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      subnet: &quot;mySubnet&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"FlexibleServer"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DBforPostgreSQL"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myFlexibleServer"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">createMode</span>: <span class="hljs-string">"PointInTimeRestore"</span>,
        <span class="hljs-attr">sourceServerResourceId</span>:
          <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBforPostgreSQL/flexibleServers/sourcepgservername"</span>,
        <span class="hljs-attr">pointInTimeUTC</span>: <span class="hljs-string">"2021-06-27T00:04:59.4078005+00:00"</span>,
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"mySubnet"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  properties: {
    sku: {
      description: 'The SKU (pricing tier) of the server.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the sku, typically, tier + family + cores, e.g. Standard_D4s_v3.'
        },
        tier: {
          type: 'string',
          description: 'The tier of the particular SKU, e.g. Burstable.',
          enum: [ 'Burstable', 'GeneralPurpose', 'MemoryOptimized' ],
          'x-ms-enum': { name: 'SkuTier', modelAsString: true }
        }
      },
      required: [ 'name', 'tier' ]
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the server.',
      properties: {
        administratorLogin: {
          type: 'string',
          description: &quot;The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation).&quot;,
          'x-ms-mutability': [ 'create', 'read' ]
        },
        administratorLoginPassword: {
          type: 'string',
          description: 'The administrator login password (required for server creation).',
          'x-ms-secret': true,
          format: 'password',
          'x-ms-mutability': [ 'create', 'update' ]
        },
        version: {
          description: 'PostgreSQL Server version.',
          type: 'string',
          enum: [ '14', '13', '12', '11' ],
          'x-ms-enum': { name: 'ServerVersion', modelAsString: true }
        },
        minorVersion: {
          type: 'string',
          description: 'The minor version of the server.',
          readOnly: true
        },
        state: {
          type: 'string',
          description: 'A state of a server that is visible to user.',
          readOnly: true,
          enum: [
            'Ready',
            'Dropping',
            'Disabled',
            'Starting',
            'Stopping',
            'Stopped',
            'Updating'
          ],
          'x-ms-enum': { name: 'ServerState', modelAsString: true }
        },
        fullyQualifiedDomainName: {
          type: 'string',
          description: 'The fully qualified domain name of a server.',
          readOnly: true
        },
        storage: {
          default: null,
          description: 'Storage properties of a server.',
          properties: {
            storageSizeGB: {
              type: 'integer',
              format: 'int32',
              description: 'Max storage allowed for a server.'
            }
          }
        },
        backup: {
          default: null,
          description: 'Backup properties of a server.',
          properties: {
            backupRetentionDays: {
              type: 'integer',
              format: 'int32',
              default: 7,
              description: 'Backup retention days for the server.'
            },
            geoRedundantBackup: {
              type: 'string',
              default: 'Disabled',
              description: 'A value indicating whether Geo-Redundant backup is enabled on the server.',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': { name: 'GeoRedundantBackupEnum', modelAsString: true },
              'x-ms-mutability': [ 'create', 'read' ]
            },
            earliestRestoreDate: {
              type: 'string',
              format: 'date-time',
              description: 'The earliest restore point time (ISO8601 format) for server.',
              readOnly: true
            }
          }
        },
        network: {
          default: null,
          description: 'Network properties of a server.',
          'x-ms-mutability': [ 'create', 'read' ],
          properties: {
            publicNetworkAccess: {
              type: 'string',
              description: 'public network access is enabled or not',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': {
                name: 'ServerPublicNetworkAccessState',
                modelAsString: true
              },
              readOnly: true
            },
            delegatedSubnetResourceId: {
              type: 'string',
              format: 'arm-id',
              'x-ms-arm-id-details': {
                allowedResources: [
                  { type: 'Microsoft.Network/virtualNetworks/subnets' }
                ]
              },
              default: '',
              description: 'delegated subnet arm resource id.',
              'x-ms-mutability': [ 'create', 'read' ]
            },
            privateDnsZoneArmResourceId: {
              type: 'string',
              format: 'arm-id',
              'x-ms-arm-id-details': {
                allowedResources: [ { type: 'Microsoft.Network/privateDnsZones' } ]
              },
              default: '',
              description: 'private dns zone arm resource id.',
              'x-ms-mutability': [ 'create', 'read' ]
            }
          }
        },
        highAvailability: {
          default: null,
          description: 'High availability properties of a server.',
          properties: {
            mode: {
              type: 'string',
              default: 'Disabled',
              description: 'The HA mode for the server.',
              enum: [ 'Disabled', 'ZoneRedundant' ],
              'x-ms-enum': { name: 'HighAvailabilityMode', modelAsString: true }
            },
            state: {
              type: 'string',
              description: 'A state of a HA server that is visible to user.',
              enum: [
                'NotEnabled',
                'CreatingStandby',
                'ReplicatingData',
                'FailingOver',
                'Healthy',
                'RemovingStandby'
              ],
              'x-ms-enum': { name: 'ServerHAState', modelAsString: true },
              readOnly: true
            },
            standbyAvailabilityZone: {
              type: 'string',
              default: '',
              description: 'availability zone information of the standby.'
            }
          }
        },
        maintenanceWindow: {
          default: null,
          description: 'Maintenance window properties of a server.',
          'x-ms-mutability': [ 'update', 'read' ],
          type: 'object',
          properties: {
            customWindow: {
              type: 'string',
              default: 'Disabled',
              description: 'indicates whether custom window is enabled or disabled'
            },
            startHour: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'start hour for maintenance window'
            },
            startMinute: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'start minute for maintenance window'
            },
            dayOfWeek: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'day of week for maintenance window'
            }
          }
        },
        sourceServerResourceId: {
          type: 'string',
          format: 'arm-id',
          'x-ms-arm-id-details': {
            allowedResources: [ { type: 'Microsoft.DBforPostgreSQL/flexibleServers' } ]
          },
          description: &quot;The source server resource ID to restore from. It's required when 'createMode' is 'PointInTimeRestore'.&quot;,
          'x-ms-mutability': [ 'create' ]
        },
        pointInTimeUTC: {
          type: 'string',
          format: 'date-time',
          description: &quot;Restore point creation time (ISO8601 format), specifying the time to restore from. It's required when 'createMode' is 'PointInTimeRestore'.&quot;,
          'x-ms-mutability': [ 'create' ]
        },
        availabilityZone: {
          type: 'string',
          default: '',
          description: 'availability zone information of the server.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        createMode: {
          type: 'string',
          description: 'The mode to create a new PostgreSQL server.',
          enum: [ 'Default', 'Create', 'Update', 'PointInTimeRestore' ],
          'x-ms-enum': { name: 'CreateMode', modelAsString: true },
          'x-ms-mutability': [ 'create', 'update' ]
        }
      }
    },
    systemData: {
      readOnly: true,
      description: 'The system metadata relating to this resource.',
      type: 'object',
      properties: {
        createdBy: {
          type: 'string',
          description: 'The identity that created the resource.'
        },
        createdByType: {
          type: 'string',
          description: 'The type of identity that created the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource creation (UTC).'
        },
        lastModifiedBy: {
          type: 'string',
          description: 'The identity that last modified the resource.'
        },
        lastModifiedByType: {
          type: 'string',
          description: 'The type of identity that last modified the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        lastModifiedAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource last modification (UTC)'
        }
      }
    }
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
  description: 'Represents a server.'
}
" style="position: relative;">{
  properties: {
    sku: {
      description: 'The SKU (pricing tier) of the server.',
      properties: {
        name: {
          type: 'string',
          description: 'The name of the sku, typically, tier + family + cores, e.g. Standard_D4s_v3.'
        },
        tier: {
          type: 'string',
          description: 'The tier of the particular SKU, e.g. Burstable.',
          enum: [ 'Burstable', 'GeneralPurpose', 'MemoryOptimized' ],
          'x-ms-enum': { name: 'SkuTier', modelAsString: true }
        }
      },
      required: [ 'name', 'tier' ]
    },
    properties: {
      'x-ms-client-flatten': true,
      description: 'Properties of the server.',
      properties: {
        administratorLogin: {
          type: 'string',
          description: "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation).",
          'x-ms-mutability': [ 'create', 'read' ]
        },
        administratorLoginPassword: {
          type: 'string',
          description: 'The administrator login password (required for server creation).',
          'x-ms-secret': true,
          format: 'password',
          'x-ms-mutability': [ 'create', 'update' ]
        },
        version: {
          description: 'PostgreSQL Server version.',
          type: 'string',
          enum: [ '14', '13', '12', '11' ],
          'x-ms-enum': { name: 'ServerVersion', modelAsString: true }
        },
        minorVersion: {
          type: 'string',
          description: 'The minor version of the server.',
          readOnly: true
        },
        state: {
          type: 'string',
          description: 'A state of a server that is visible to user.',
          readOnly: true,
          enum: [
            'Ready',
            'Dropping',
            'Disabled',
            'Starting',
            'Stopping',
            'Stopped',
            'Updating'
          ],
          'x-ms-enum': { name: 'ServerState', modelAsString: true }
        },
        fullyQualifiedDomainName: {
          type: 'string',
          description: 'The fully qualified domain name of a server.',
          readOnly: true
        },
        storage: {
          default: null,
          description: 'Storage properties of a server.',
          properties: {
            storageSizeGB: {
              type: 'integer',
              format: 'int32',
              description: 'Max storage allowed for a server.'
            }
          }
        },
        backup: {
          default: null,
          description: 'Backup properties of a server.',
          properties: {
            backupRetentionDays: {
              type: 'integer',
              format: 'int32',
              default: 7,
              description: 'Backup retention days for the server.'
            },
            geoRedundantBackup: {
              type: 'string',
              default: 'Disabled',
              description: 'A value indicating whether Geo-Redundant backup is enabled on the server.',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': { name: 'GeoRedundantBackupEnum', modelAsString: true },
              'x-ms-mutability': [ 'create', 'read' ]
            },
            earliestRestoreDate: {
              type: 'string',
              format: 'date-time',
              description: 'The earliest restore point time (ISO8601 format) for server.',
              readOnly: true
            }
          }
        },
        network: {
          default: null,
          description: 'Network properties of a server.',
          'x-ms-mutability': [ 'create', 'read' ],
          properties: {
            publicNetworkAccess: {
              type: 'string',
              description: 'public network access is enabled or not',
              enum: [ 'Enabled', 'Disabled' ],
              'x-ms-enum': {
                name: 'ServerPublicNetworkAccessState',
                modelAsString: true
              },
              readOnly: true
            },
            delegatedSubnetResourceId: {
              type: 'string',
              format: 'arm-id',
              'x-ms-arm-id-details': {
                allowedResources: [
                  { type: 'Microsoft.Network/virtualNetworks/subnets' }
                ]
              },
              default: '',
              description: 'delegated subnet arm resource id.',
              'x-ms-mutability': [ 'create', 'read' ]
            },
            privateDnsZoneArmResourceId: {
              type: 'string',
              format: 'arm-id',
              'x-ms-arm-id-details': {
                allowedResources: [ { type: 'Microsoft.Network/privateDnsZones' } ]
              },
              default: '',
              description: 'private dns zone arm resource id.',
              'x-ms-mutability': [ 'create', 'read' ]
            }
          }
        },
        highAvailability: {
          default: null,
          description: 'High availability properties of a server.',
          properties: {
            mode: {
              type: 'string',
              default: 'Disabled',
              description: 'The HA mode for the server.',
              enum: [ 'Disabled', 'ZoneRedundant' ],
              'x-ms-enum': { name: 'HighAvailabilityMode', modelAsString: true }
            },
            state: {
              type: 'string',
              description: 'A state of a HA server that is visible to user.',
              enum: [
                'NotEnabled',
                'CreatingStandby',
                'ReplicatingData',
                'FailingOver',
                'Healthy',
                'RemovingStandby'
              ],
              'x-ms-enum': { name: 'ServerHAState', modelAsString: true },
              readOnly: true
            },
            standbyAvailabilityZone: {
              type: 'string',
              default: '',
              description: 'availability zone information of the standby.'
            }
          }
        },
        maintenanceWindow: {
          default: null,
          description: 'Maintenance window properties of a server.',
          'x-ms-mutability': [ 'update', 'read' ],
          type: 'object',
          properties: {
            customWindow: {
              type: 'string',
              default: 'Disabled',
              description: 'indicates whether custom window is enabled or disabled'
            },
            startHour: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'start hour for maintenance window'
            },
            startMinute: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'start minute for maintenance window'
            },
            dayOfWeek: {
              type: 'integer',
              format: 'int32',
              default: 0,
              description: 'day of week for maintenance window'
            }
          }
        },
        sourceServerResourceId: {
          type: 'string',
          format: 'arm-id',
          'x-ms-arm-id-details': {
            allowedResources: [ { type: 'Microsoft.DBforPostgreSQL/flexibleServers' } ]
          },
          description: "The source server resource ID to restore from. It's required when 'createMode' is 'PointInTimeRestore'.",
          'x-ms-mutability': [ 'create' ]
        },
        pointInTimeUTC: {
          type: 'string',
          format: 'date-time',
          description: "Restore point creation time (ISO8601 format), specifying the time to restore from. It's required when 'createMode' is 'PointInTimeRestore'.",
          'x-ms-mutability': [ 'create' ]
        },
        availabilityZone: {
          type: 'string',
          default: '',
          description: 'availability zone information of the server.',
          'x-ms-mutability': [ 'create', 'read' ]
        },
        createMode: {
          type: 'string',
          description: 'The mode to create a new PostgreSQL server.',
          enum: [ 'Default', 'Create', 'Update', 'PointInTimeRestore' ],
          'x-ms-enum': { name: 'CreateMode', modelAsString: true },
          'x-ms-mutability': [ 'create', 'update' ]
        }
      }
    },
    systemData: {
      readOnly: true,
      description: 'The system metadata relating to this resource.',
      type: 'object',
      properties: {
        createdBy: {
          type: 'string',
          description: 'The identity that created the resource.'
        },
        createdByType: {
          type: 'string',
          description: 'The type of identity that created the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        createdAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource creation (UTC).'
        },
        lastModifiedBy: {
          type: 'string',
          description: 'The identity that last modified the resource.'
        },
        lastModifiedByType: {
          type: 'string',
          description: 'The type of identity that last modified the resource.',
          enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
          'x-ms-enum': { name: 'createdByType', modelAsString: true }
        },
        lastModifiedAt: {
          type: 'string',
          format: 'date-time',
          description: 'The timestamp of resource last modification (UTC)'
        }
      }
    }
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
  description: 'Represents a server.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2021-06-01/postgresql.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

// docs/Providers/Azure/resources/DBforPostgreSQL/Server.md
var frontmatter = {
	"id": "Server",
	"title": "Server"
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
var contentHtml = `<h1 id="server">Server</h1>
<p>Provides a <strong>Server</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-a-new-server">Create a new server</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServer({
  name: &quot;myServer&quot;,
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
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    subnet: resources.Network.Subnet[&quot;mySubnet&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServer</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServer"</span>,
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
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">subnet</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">Subnet</span>[<span class="hljs-string">"mySubnet"</span>],
  }),
});

</code></pre>
<h3 id="create-a-database-as-a-point-in-time-restore">Create a database as a point in time restore</h3>
<pre><code class="language-js hljs" data-code="provider.DBforPostgreSQL.makeServer({
  name: &quot;myServer&quot;,
  properties: () => ({
    location: &quot;westus&quot;,
    properties: {
      createMode: &quot;PointInTimeRestore&quot;,
      sourceServerResourceId:
        &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBforPostgreSQL/flexibleServers/sourcepgservername&quot;,
      pointInTimeUTC: &quot;2021-06-27T00:04:59.4078005+00:00&quot;,
    },
  }),
  dependencies: ({ resources }) => ({
    resourceGroup: resources.Resources.ResourceGroup[&quot;myResourceGroup&quot;],
    subnet: resources.Network.Subnet[&quot;mySubnet&quot;],
  }),
});

" style="position: relative;">provider.<span class="hljs-property">DBforPostgreSQL</span>.<span class="hljs-title function_">makeServer</span>({
  <span class="hljs-attr">name</span>: <span class="hljs-string">"myServer"</span>,
  <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
    <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">createMode</span>: <span class="hljs-string">"PointInTimeRestore"</span>,
      <span class="hljs-attr">sourceServerResourceId</span>:
        <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBforPostgreSQL/flexibleServers/sourcepgservername"</span>,
      <span class="hljs-attr">pointInTimeUTC</span>: <span class="hljs-string">"2021-06-27T00:04:59.4078005+00:00"</span>,
    },
  }),
  <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{ resources }</span>) =&gt;</span> ({
    <span class="hljs-attr">resourceGroup</span>: resources.<span class="hljs-property">Resources</span>.<span class="hljs-property">ResourceGroup</span>[<span class="hljs-string">"myResourceGroup"</span>],
    <span class="hljs-attr">subnet</span>: resources.<span class="hljs-property">Network</span>.<span class="hljs-property">Subnet</span>[<span class="hljs-string">"mySubnet"</span>],
  }),
});

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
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
          enum: [ '13', '12', '11' ],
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
              default: '',
              description: 'delegated subnet arm resource id.',
              'x-ms-mutability': [ 'create', 'read' ]
            },
            privateDnsZoneArmResourceId: {
              type: 'string',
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
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">sku</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The SKU (pricing tier) of the server.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">name</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the sku, typically, tier + family + cores, e.g. Standard_D4s_v3.'</span>
        },
        <span class="hljs-attr">tier</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The tier of the particular SKU, e.g. Burstable.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Burstable'</span>, <span class="hljs-string">'GeneralPurpose'</span>, <span class="hljs-string">'MemoryOptimized'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'SkuTier'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'name'</span>, <span class="hljs-string">'tier'</span> ]
    },
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Properties of the server.'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">administratorLogin</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation)."</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ]
        },
        <span class="hljs-attr">administratorLoginPassword</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The administrator login password (required for server creation).'</span>,
          <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'password'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
        },
        <span class="hljs-attr">version</span>: {
          <span class="hljs-attr">description</span>: <span class="hljs-string">'PostgreSQL Server version.'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'13'</span>, <span class="hljs-string">'12'</span>, <span class="hljs-string">'11'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerVersion'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">minorVersion</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The minor version of the server.'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">state</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'A state of a server that is visible to user.'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">enum</span>: [
            <span class="hljs-string">'Ready'</span>,
            <span class="hljs-string">'Dropping'</span>,
            <span class="hljs-string">'Disabled'</span>,
            <span class="hljs-string">'Starting'</span>,
            <span class="hljs-string">'Stopping'</span>,
            <span class="hljs-string">'Stopped'</span>,
            <span class="hljs-string">'Updating'</span>
          ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">fullyQualifiedDomainName</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The fully qualified domain name of a server.'</span>,
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
        },
        <span class="hljs-attr">storage</span>: {
          <span class="hljs-attr">default</span>: <span class="hljs-literal">null</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Storage properties of a server.'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">storageSizeGB</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Max storage allowed for a server.'</span>
            }
          }
        },
        <span class="hljs-attr">backup</span>: {
          <span class="hljs-attr">default</span>: <span class="hljs-literal">null</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Backup properties of a server.'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">backupRetentionDays</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-number">7</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Backup retention days for the server.'</span>
            },
            <span class="hljs-attr">geoRedundantBackup</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'Disabled'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'A value indicating whether Geo-Redundant backup is enabled on the server.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'GeoRedundantBackupEnum'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
              <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ]
            },
            <span class="hljs-attr">earliestRestoreDate</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The earliest restore point time (ISO8601 format) for server.'</span>,
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            }
          }
        },
        <span class="hljs-attr">network</span>: {
          <span class="hljs-attr">default</span>: <span class="hljs-literal">null</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Network properties of a server.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ],
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">publicNetworkAccess</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'public network access is enabled or not'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Enabled'</span>, <span class="hljs-string">'Disabled'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: {
                <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerPublicNetworkAccessState'</span>,
                <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span>
              },
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            },
            <span class="hljs-attr">delegatedSubnetResourceId</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">''</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'delegated subnet arm resource id.'</span>,
              <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ]
            },
            <span class="hljs-attr">privateDnsZoneArmResourceId</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">''</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'private dns zone arm resource id.'</span>,
              <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ]
            }
          }
        },
        <span class="hljs-attr">highAvailability</span>: {
          <span class="hljs-attr">default</span>: <span class="hljs-literal">null</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'High availability properties of a server.'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">mode</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'Disabled'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The HA mode for the server.'</span>,
              <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Disabled'</span>, <span class="hljs-string">'ZoneRedundant'</span> ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'HighAvailabilityMode'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">state</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'A state of a HA server that is visible to user.'</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'NotEnabled'</span>,
                <span class="hljs-string">'CreatingStandby'</span>,
                <span class="hljs-string">'ReplicatingData'</span>,
                <span class="hljs-string">'FailingOver'</span>,
                <span class="hljs-string">'Healthy'</span>,
                <span class="hljs-string">'RemovingStandby'</span>
              ],
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'ServerHAState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>
            },
            <span class="hljs-attr">standbyAvailabilityZone</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">''</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'availability zone information of the standby.'</span>
            }
          }
        },
        <span class="hljs-attr">maintenanceWindow</span>: {
          <span class="hljs-attr">default</span>: <span class="hljs-literal">null</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Maintenance window properties of a server.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'update'</span>, <span class="hljs-string">'read'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">customWindow</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-string">'Disabled'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'indicates whether custom window is enabled or disabled'</span>
            },
            <span class="hljs-attr">startHour</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'start hour for maintenance window'</span>
            },
            <span class="hljs-attr">startMinute</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'start minute for maintenance window'</span>
            },
            <span class="hljs-attr">dayOfWeek</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span>,
              <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>,
              <span class="hljs-attr">default</span>: <span class="hljs-number">0</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'day of week for maintenance window'</span>
            }
          }
        },
        <span class="hljs-attr">sourceServerResourceId</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"The source server resource ID to restore from. It's required when 'createMode' is 'PointInTimeRestore'."</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ]
        },
        <span class="hljs-attr">pointInTimeUTC</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">"Restore point creation time (ISO8601 format), specifying the time to restore from. It's required when 'createMode' is 'PointInTimeRestore'."</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span> ]
        },
        <span class="hljs-attr">availabilityZone</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">default</span>: <span class="hljs-string">''</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'availability zone information of the server.'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'read'</span> ]
        },
        <span class="hljs-attr">createMode</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The mode to create a new PostgreSQL server.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Default'</span>, <span class="hljs-string">'Create'</span>, <span class="hljs-string">'Update'</span>, <span class="hljs-string">'PointInTimeRestore'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'CreateMode'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> },
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
        }
      }
    },
    <span class="hljs-attr">systemData</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'The system metadata relating to this resource.'</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">createdBy</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that created the resource.'</span>
        },
        <span class="hljs-attr">createdByType</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that created the resource.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">createdAt</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource creation (UTC).'</span>
        },
        <span class="hljs-attr">lastModifiedBy</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The identity that last modified the resource.'</span>
        },
        <span class="hljs-attr">lastModifiedByType</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of identity that last modified the resource.'</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'User'</span>, <span class="hljs-string">'Application'</span>, <span class="hljs-string">'ManagedIdentity'</span>, <span class="hljs-string">'Key'</span> ],
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'createdByType'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">lastModifiedAt</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The timestamp of resource last modification (UTC)'</span>
        }
      }
    }
  },
  <span class="hljs-attr">allOf</span>: [
    {
      <span class="hljs-attr">title</span>: <span class="hljs-string">'Tracked Resource'</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">"The resource model definition for an Azure Resource Manager tracked top level resource which has 'tags' and a 'location'"</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">tags</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">additionalProperties</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Resource tags.'</span>
        },
        <span class="hljs-attr">location</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'read'</span>, <span class="hljs-string">'create'</span> ],
          <span class="hljs-attr">description</span>: <span class="hljs-string">'The geo-location where the resource lives'</span>
        }
      },
      <span class="hljs-attr">required</span>: [ <span class="hljs-string">'location'</span> ],
      <span class="hljs-attr">allOf</span>: [
        {
          <span class="hljs-attr">title</span>: <span class="hljs-string">'Resource'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Common fields that are returned in the response for all Azure Resource Manager resources'</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">id</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}'</span>
            },
            <span class="hljs-attr">name</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The name of the resource'</span>
            },
            <span class="hljs-attr">type</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"'</span>
            }
          },
          <span class="hljs-string">'x-ms-azure-resource'</span>: <span class="hljs-literal">true</span>
        }
      ]
    }
  ],
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents a server.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/stable/2021-06-01/postgresql.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

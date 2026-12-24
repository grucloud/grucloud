// docs/Providers/Azure/resources/DBforPostgreSQL/Migration.md
var frontmatter = {
	"id": "Migration",
	"title": "Migration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Migrations_Create",
			"id": "migrations-create",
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
var contentHtml = `<h1 id="migration">Migration</h1>
<p>Provides a <strong>Migration</strong> from the <strong>DBforPostgreSQL</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="migrations-create">Migrations_Create</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Migration&quot;,
    group: &quot;DBforPostgreSQL&quot;,
    name: &quot;myMigration&quot;,
    properties: () => ({
      properties: {
        sourceDBServerResourceId:
          &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBForPostgreSql/servers/testsource&quot;,
        secretParameters: {
          adminCredentials: {
            sourceServerPassword: &quot;testsourcepassword&quot;,
            targetServerPassword: &quot;testtargetpassword&quot;,
          },
          aadApp: {
            aadSecret: &quot;testaadsecret&quot;,
            clientId: &quot;cccccccc-cccc-cccc-cccc-cccccccccccc&quot;,
            tenantId: &quot;tttttttt-tttt-tttt-tttt-tttttttttttt&quot;,
          },
        },
        dBsToMigrate: [&quot;db1&quot;, &quot;db2&quot;, &quot;db3&quot;, &quot;db4&quot;],
        migrationResourceGroup: {
          resourceId:
            &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg&quot;,
          subnetResourceId:
            &quot;/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.Network/virtualNetworks/testvnet/subnets/default&quot;,
        },
      },
      location: &quot;westus&quot;,
    }),
    dependencies: ({}) => ({
      userAssignedIdentity: &quot;myUserAssignedIdentity&quot;,
      subnet: &quot;mySubnet&quot;,
      targetDBServer: &quot;myFlexibleServer&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Migration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"DBforPostgreSQL"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMigration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">sourceDBServerResourceId</span>:
          <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.DBForPostgreSql/servers/testsource"</span>,
        <span class="hljs-attr">secretParameters</span>: {
          <span class="hljs-attr">adminCredentials</span>: {
            <span class="hljs-attr">sourceServerPassword</span>: <span class="hljs-string">"testsourcepassword"</span>,
            <span class="hljs-attr">targetServerPassword</span>: <span class="hljs-string">"testtargetpassword"</span>,
          },
          <span class="hljs-attr">aadApp</span>: {
            <span class="hljs-attr">aadSecret</span>: <span class="hljs-string">"testaadsecret"</span>,
            <span class="hljs-attr">clientId</span>: <span class="hljs-string">"cccccccc-cccc-cccc-cccc-cccccccccccc"</span>,
            <span class="hljs-attr">tenantId</span>: <span class="hljs-string">"tttttttt-tttt-tttt-tttt-tttttttttttt"</span>,
          },
        },
        <span class="hljs-attr">dBsToMigrate</span>: [<span class="hljs-string">"db1"</span>, <span class="hljs-string">"db2"</span>, <span class="hljs-string">"db3"</span>, <span class="hljs-string">"db4"</span>],
        <span class="hljs-attr">migrationResourceGroup</span>: {
          <span class="hljs-attr">resourceId</span>:
            <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg"</span>,
          <span class="hljs-attr">subnetResourceId</span>:
            <span class="hljs-string">"/subscriptions/ffffffff-ffff-ffff-ffff-ffffffffffff/resourceGroups/testrg/providers/Microsoft.Network/virtualNetworks/testvnet/subnets/default"</span>,
        },
      },
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">userAssignedIdentity</span>: <span class="hljs-string">"myUserAssignedIdentity"</span>,
      <span class="hljs-attr">subnet</span>: <span class="hljs-string">"mySubnet"</span>,
      <span class="hljs-attr">targetDBServer</span>: <span class="hljs-string">"myFlexibleServer"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../ManagedIdentity/UserAssignedIdentity.md">UserAssignedIdentity</a></li>
<li><a href="../Network/Subnet.md">Subnet</a></li>
<li><a href="../DBforPostgreSQL/FlexibleServer.md">FlexibleServer</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-js hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      description: 'Migration resource properties.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        migrationId: { type: 'string', format: 'uuid', readOnly: true },
        migrationName: { type: 'string', readOnly: true },
        migrationDetailsLevel: {
          readOnly: true,
          enum: [ 'Default', 'Summary', 'Full' ],
          type: 'string',
          description: 'Migration details level.',
          'x-ms-enum': { name: 'MigrationDetailsLevel', modelAsString: true }
        },
        currentStatus: {
          readOnly: true,
          type: 'object',
          properties: {
            state: {
              readOnly: true,
              enum: [
                'InProgress',
                'WaitingForUserAction',
                'Canceled',
                'Failed',
                'Succeeded'
              ],
              type: 'string',
              description: 'Migration state.',
              'x-ms-enum': { name: 'MigrationState', modelAsString: true }
            },
            error: { type: 'string', readOnly: true },
            currentSubStateDetails: {
              readOnly: true,
              type: 'object',
              properties: {
                currentSubState: {
                  readOnly: true,
                  enum: [
                    'PerformingPreRequisiteSteps',
                    'WaitingForLogicalReplicationSetupRequestOnSourceDB',
                    'WaitingForDBsToMigrateSpecification',
                    'WaitingForTargetDBOverwriteConfirmation',
                    'WaitingForDataMigrationScheduling',
                    'WaitingForDataMigrationWindow',
                    'MigratingData',
                    'WaitingForCutoverTrigger',
                    'CompletingMigration',
                    'Completed'
                  ],
                  type: 'string',
                  description: 'Migration sub state.',
                  'x-ms-enum': { name: 'MigrationSubState', modelAsString: true }
                }
              },
              description: 'Migration sub state details.'
            }
          },
          description: 'Migration status.'
        },
        sourceDBServerMetadata: {
          readOnly: true,
          type: 'object',
          properties: {
            location: { type: 'string' },
            version: { type: 'string' },
            storageMB: { format: 'int32', type: 'integer' },
            sku: {
              type: 'object',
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
              required: [ 'name', 'tier' ],
              description: 'Sku information related properties of a server.'
            }
          },
          description: 'Database server metadata.'
        },
        targetDBServerMetadata: {
          readOnly: true,
          type: 'object',
          properties: {
            location: { type: 'string' },
            version: { type: 'string' },
            storageMB: { format: 'int32', type: 'integer' },
            sku: {
              type: 'object',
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
              required: [ 'name', 'tier' ],
              description: 'Sku information related properties of a server.'
            }
          },
          description: 'Database server metadata.'
        },
        sourceDBServerResourceId: { type: 'string' },
        secretParameters: {
          required: [ 'aadApp', 'adminCredentials' ],
          type: 'object',
          properties: {
            adminCredentials: {
              'x-ms-secret': true,
              'x-ms-external': true,
              type: 'object',
              required: [ 'sourceServerPassword', 'targetServerPassword' ],
              properties: {
                sourceServerPassword: {
                  type: 'string',
                  'x-ms-secret': true,
                  'x-ms-external': true,
                  'x-ms-mutability': [ 'create', 'update' ]
                },
                targetServerPassword: {
                  type: 'string',
                  'x-ms-secret': true,
                  'x-ms-external': true,
                  'x-ms-mutability': [ 'create', 'update' ]
                }
              },
              description: 'Server admin credentials.'
            },
            aadApp: {
              'x-ms-secret': true,
              'x-ms-external': true,
              type: 'object',
              required: [ 'aadSecret', 'clientId', 'tenantId' ],
              properties: {
                aadSecret: {
                  type: 'string',
                  'x-ms-secret': true,
                  'x-ms-external': true,
                  'x-ms-mutability': [ 'create', 'update' ]
                },
                clientId: { type: 'string', format: 'uuid' },
                tenantId: { type: 'string', format: 'uuid' }
              },
              description: 'Azure active directory application.'
            }
          },
          description: 'Migration secret parameters.'
        },
        userAssignedIdentityResourceId: { type: 'string' },
        targetDBServerResourceId: { type: 'string', readOnly: true },
        dBsToMigrate: { maxItems: 8, type: 'array', items: { type: 'string' } },
        migrationResourceGroup: {
          type: 'object',
          properties: {
            resourceId: { type: 'string' },
            subnetResourceId: { type: 'string' }
          },
          description: 'Migration resource group.'
        },
        setupLogicalReplicationOnSourceDBIfNeeded: { type: 'boolean' },
        overwriteDBsInTarget: { type: 'boolean' },
        migrationWindowStartTimeInUtc: { format: 'date-time', type: 'string' },
        startDataMigration: { type: 'boolean' },
        triggerCutover: { type: 'boolean' }
      }
    },
    systemData: {
      readOnly: true,
      description: 'Metadata pertaining to creation and last modification of the resource.',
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
  description: 'Represents a migration resource.'
}
" style="position: relative;">{
  <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
  <span class="hljs-attr">properties</span>: {
    <span class="hljs-attr">properties</span>: {
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration resource properties.'</span>,
      <span class="hljs-string">'x-ms-client-flatten'</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">migrationId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">format</span>: <span class="hljs-string">'uuid'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">migrationName</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">migrationDetailsLevel</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">enum</span>: [ <span class="hljs-string">'Default'</span>, <span class="hljs-string">'Summary'</span>, <span class="hljs-string">'Full'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration details level.'</span>,
          <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'MigrationDetailsLevel'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
        },
        <span class="hljs-attr">currentStatus</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">state</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">enum</span>: [
                <span class="hljs-string">'InProgress'</span>,
                <span class="hljs-string">'WaitingForUserAction'</span>,
                <span class="hljs-string">'Canceled'</span>,
                <span class="hljs-string">'Failed'</span>,
                <span class="hljs-string">'Succeeded'</span>
              ],
              <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration state.'</span>,
              <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'MigrationState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
            },
            <span class="hljs-attr">error</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span> },
            <span class="hljs-attr">currentSubStateDetails</span>: {
              <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">currentSubState</span>: {
                  <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-attr">enum</span>: [
                    <span class="hljs-string">'PerformingPreRequisiteSteps'</span>,
                    <span class="hljs-string">'WaitingForLogicalReplicationSetupRequestOnSourceDB'</span>,
                    <span class="hljs-string">'WaitingForDBsToMigrateSpecification'</span>,
                    <span class="hljs-string">'WaitingForTargetDBOverwriteConfirmation'</span>,
                    <span class="hljs-string">'WaitingForDataMigrationScheduling'</span>,
                    <span class="hljs-string">'WaitingForDataMigrationWindow'</span>,
                    <span class="hljs-string">'MigratingData'</span>,
                    <span class="hljs-string">'WaitingForCutoverTrigger'</span>,
                    <span class="hljs-string">'CompletingMigration'</span>,
                    <span class="hljs-string">'Completed'</span>
                  ],
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration sub state.'</span>,
                  <span class="hljs-string">'x-ms-enum'</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">'MigrationSubState'</span>, <span class="hljs-attr">modelAsString</span>: <span class="hljs-literal">true</span> }
                }
              },
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration sub state details.'</span>
            }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration status.'</span>
        },
        <span class="hljs-attr">sourceDBServerMetadata</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">location</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">version</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">storageMB</span>: { <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span> },
            <span class="hljs-attr">sku</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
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
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'name'</span>, <span class="hljs-string">'tier'</span> ],
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Sku information related properties of a server.'</span>
            }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Database server metadata.'</span>
        },
        <span class="hljs-attr">targetDBServerMetadata</span>: {
          <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">location</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">version</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">storageMB</span>: { <span class="hljs-attr">format</span>: <span class="hljs-string">'int32'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'integer'</span> },
            <span class="hljs-attr">sku</span>: {
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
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
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'name'</span>, <span class="hljs-string">'tier'</span> ],
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Sku information related properties of a server.'</span>
            }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Database server metadata.'</span>
        },
        <span class="hljs-attr">sourceDBServerResourceId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">secretParameters</span>: {
          <span class="hljs-attr">required</span>: [ <span class="hljs-string">'aadApp'</span>, <span class="hljs-string">'adminCredentials'</span> ],
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">adminCredentials</span>: {
              <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-string">'x-ms-external'</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'sourceServerPassword'</span>, <span class="hljs-string">'targetServerPassword'</span> ],
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">sourceServerPassword</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-external'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
                },
                <span class="hljs-attr">targetServerPassword</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-external'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
                }
              },
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Server admin credentials.'</span>
            },
            <span class="hljs-attr">aadApp</span>: {
              <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-string">'x-ms-external'</span>: <span class="hljs-literal">true</span>,
              <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
              <span class="hljs-attr">required</span>: [ <span class="hljs-string">'aadSecret'</span>, <span class="hljs-string">'clientId'</span>, <span class="hljs-string">'tenantId'</span> ],
              <span class="hljs-attr">properties</span>: {
                <span class="hljs-attr">aadSecret</span>: {
                  <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>,
                  <span class="hljs-string">'x-ms-secret'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-external'</span>: <span class="hljs-literal">true</span>,
                  <span class="hljs-string">'x-ms-mutability'</span>: [ <span class="hljs-string">'create'</span>, <span class="hljs-string">'update'</span> ]
                },
                <span class="hljs-attr">clientId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">format</span>: <span class="hljs-string">'uuid'</span> },
                <span class="hljs-attr">tenantId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">format</span>: <span class="hljs-string">'uuid'</span> }
              },
              <span class="hljs-attr">description</span>: <span class="hljs-string">'Azure active directory application.'</span>
            }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration secret parameters.'</span>
        },
        <span class="hljs-attr">userAssignedIdentityResourceId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">targetDBServerResourceId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span>, <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span> },
        <span class="hljs-attr">dBsToMigrate</span>: { <span class="hljs-attr">maxItems</span>: <span class="hljs-number">8</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'array'</span>, <span class="hljs-attr">items</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> } },
        <span class="hljs-attr">migrationResourceGroup</span>: {
          <span class="hljs-attr">type</span>: <span class="hljs-string">'object'</span>,
          <span class="hljs-attr">properties</span>: {
            <span class="hljs-attr">resourceId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
            <span class="hljs-attr">subnetResourceId</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> }
          },
          <span class="hljs-attr">description</span>: <span class="hljs-string">'Migration resource group.'</span>
        },
        <span class="hljs-attr">setupLogicalReplicationOnSourceDBIfNeeded</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span> },
        <span class="hljs-attr">overwriteDBsInTarget</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span> },
        <span class="hljs-attr">migrationWindowStartTimeInUtc</span>: { <span class="hljs-attr">format</span>: <span class="hljs-string">'date-time'</span>, <span class="hljs-attr">type</span>: <span class="hljs-string">'string'</span> },
        <span class="hljs-attr">startDataMigration</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span> },
        <span class="hljs-attr">triggerCutover</span>: { <span class="hljs-attr">type</span>: <span class="hljs-string">'boolean'</span> }
      }
    },
    <span class="hljs-attr">systemData</span>: {
      <span class="hljs-attr">readOnly</span>: <span class="hljs-literal">true</span>,
      <span class="hljs-attr">description</span>: <span class="hljs-string">'Metadata pertaining to creation and last modification of the resource.'</span>,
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
  <span class="hljs-attr">description</span>: <span class="hljs-string">'Represents a migration resource.'</span>
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-06-15-privatepreview</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/postgresql/resource-manager/Microsoft.DBforPostgreSQL/preview/2021-06-15-privatepreview/Migrations.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

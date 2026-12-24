// docs/Providers/Azure/resources/ContainerRegistry/Replication.md
var frontmatter = {
	"id": "Replication",
	"title": "Replication"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "ReplicationCreate",
			"id": "replication-create",
			"level": 3,
			"children": []
		}, {
			"value": "ReplicationCreateZoneRedundant",
			"id": "replication-create-zone-redundant",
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
var contentHtml = `<h1 id="replication">Replication</h1>
<p>Provides a <strong>Replication</strong> from the <strong>ContainerRegistry</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="replication-create">ReplicationCreate</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Replication&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myReplication&quot;,
    properties: () => ({ location: &quot;eastus&quot;, tags: { key: &quot;value&quot; } }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Replication"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myReplication"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({ <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>, <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key</span>: <span class="hljs-string">"value"</span> } }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h3 id="replication-create-zone-redundant">ReplicationCreateZoneRedundant</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Replication&quot;,
    group: &quot;ContainerRegistry&quot;,
    name: &quot;myReplication&quot;,
    properties: () => ({
      location: &quot;eastus&quot;,
      tags: { key: &quot;value&quot; },
      properties: { regionEndpointEnabled: true, zoneRedundancy: &quot;Enabled&quot; },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      registry: &quot;myRegistry&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Replication"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerRegistry"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myReplication"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"eastus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key</span>: <span class="hljs-string">"value"</span> },
      <span class="hljs-attr">properties</span>: { <span class="hljs-attr">regionEndpointEnabled</span>: <span class="hljs-literal">true</span>, <span class="hljs-attr">zoneRedundancy</span>: <span class="hljs-string">"Enabled"</span> },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">registry</span>: <span class="hljs-string">"myRegistry"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerRegistry/Registry.md">Registry</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  description: 'An object that represents a replication for a container registry.',
  type: 'object',
  allOf: [
    {
      description: 'An Azure resource.',
      required: [ 'location' ],
      properties: {
        id: {
          description: 'The resource ID.',
          type: 'string',
          readOnly: true
        },
        name: {
          description: 'The name of the resource.',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'The type of the resource.',
          type: 'string',
          readOnly: true
        },
        location: {
          description: 'The location of the resource. This cannot be changed after the resource is created.',
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ]
        },
        tags: {
          description: 'The tags of the resource.',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the resource.',
          type: 'object',
          readOnly: true,
          properties: {
            createdBy: {
              description: 'The identity that created the resource.',
              type: 'string'
            },
            createdByType: {
              description: 'The type of identity that created the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'createdByType', modelAsString: true }
            },
            createdAt: {
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC).',
              type: 'string'
            },
            lastModifiedBy: {
              description: 'The identity that last modified the resource.',
              type: 'string'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'lastModifiedByType', modelAsString: true }
            },
            lastModifiedAt: {
              format: 'date-time',
              description: 'The timestamp of resource modification (UTC).',
              type: 'string'
            }
          }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of the replication.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the replication at the time the operation was called.',
          enum: [
            'Creating',
            'Updating',
            'Deleting',
            'Succeeded',
            'Failed',
            'Canceled'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        status: {
          description: 'The status of the replication at the time the operation was called.',
          readOnly: true,
          type: 'object',
          properties: {
            displayStatus: {
              description: 'The short label for the status.',
              type: 'string',
              readOnly: true
            },
            message: {
              description: 'The detailed message for the status, including alerts and error messages.',
              type: 'string',
              readOnly: true
            },
            timestamp: {
              format: 'date-time',
              description: 'The timestamp when the status was changed to the current value.',
              type: 'string',
              readOnly: true
            }
          }
        },
        regionEndpointEnabled: {
          description: &quot;Specifies whether the replication's regional endpoint is enabled. Requests will not be routed to a replication whose regional endpoint is disabled, however its data will continue to be synced with other replications.&quot;,
          default: true,
          type: 'boolean'
        },
        zoneRedundancy: {
          description: 'Whether or not zone redundancy is enabled for this container registry replication',
          default: 'Disabled',
          enum: [ 'Enabled', 'Disabled' ],
          type: 'string',
          'x-ms-enum': { name: 'ZoneRedundancy', modelAsString: true }
        }
      }
    }
  }
}
" style="position: relative;">{
  description: 'An object that represents a replication for a container registry.',
  type: 'object',
  allOf: [
    {
      description: 'An Azure resource.',
      required: [ 'location' ],
      properties: {
        id: {
          description: 'The resource ID.',
          type: 'string',
          readOnly: true
        },
        name: {
          description: 'The name of the resource.',
          type: 'string',
          readOnly: true
        },
        type: {
          description: 'The type of the resource.',
          type: 'string',
          readOnly: true
        },
        location: {
          description: 'The location of the resource. This cannot be changed after the resource is created.',
          type: 'string',
          'x-ms-mutability': [ 'read', 'create' ]
        },
        tags: {
          description: 'The tags of the resource.',
          type: 'object',
          additionalProperties: { type: 'string' }
        },
        systemData: {
          description: 'Metadata pertaining to creation and last modification of the resource.',
          type: 'object',
          readOnly: true,
          properties: {
            createdBy: {
              description: 'The identity that created the resource.',
              type: 'string'
            },
            createdByType: {
              description: 'The type of identity that created the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'createdByType', modelAsString: true }
            },
            createdAt: {
              format: 'date-time',
              description: 'The timestamp of resource creation (UTC).',
              type: 'string'
            },
            lastModifiedBy: {
              description: 'The identity that last modified the resource.',
              type: 'string'
            },
            lastModifiedByType: {
              description: 'The type of identity that last modified the resource.',
              enum: [ 'User', 'Application', 'ManagedIdentity', 'Key' ],
              type: 'string',
              'x-ms-enum': { name: 'lastModifiedByType', modelAsString: true }
            },
            lastModifiedAt: {
              format: 'date-time',
              description: 'The timestamp of resource modification (UTC).',
              type: 'string'
            }
          }
        }
      },
      'x-ms-azure-resource': true
    }
  ],
  properties: {
    properties: {
      description: 'The properties of the replication.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        provisioningState: {
          description: 'The provisioning state of the replication at the time the operation was called.',
          enum: [
            'Creating',
            'Updating',
            'Deleting',
            'Succeeded',
            'Failed',
            'Canceled'
          ],
          type: 'string',
          readOnly: true,
          'x-ms-enum': { name: 'ProvisioningState', modelAsString: true }
        },
        status: {
          description: 'The status of the replication at the time the operation was called.',
          readOnly: true,
          type: 'object',
          properties: {
            displayStatus: {
              description: 'The short label for the status.',
              type: 'string',
              readOnly: true
            },
            message: {
              description: 'The detailed message for the status, including alerts and error messages.',
              type: 'string',
              readOnly: true
            },
            timestamp: {
              format: 'date-time',
              description: 'The timestamp when the status was changed to the current value.',
              type: 'string',
              readOnly: true
            }
          }
        },
        regionEndpointEnabled: {
          description: "Specifies whether the replication's regional endpoint is enabled. Requests will not be routed to a replication whose regional endpoint is disabled, however its data will continue to be synced with other replications.",
          default: true,
          type: 'boolean'
        },
        zoneRedundancy: {
          description: 'Whether or not zone redundancy is enabled for this container registry replication',
          default: 'Disabled',
          enum: [ 'Enabled', 'Disabled' ],
          type: 'string',
          'x-ms-enum': { name: 'ZoneRedundancy', modelAsString: true }
        }
      }
    }
  }
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2021-09-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerregistry/resource-manager/Microsoft.ContainerRegistry/stable/2021-09-01/containerregistry.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

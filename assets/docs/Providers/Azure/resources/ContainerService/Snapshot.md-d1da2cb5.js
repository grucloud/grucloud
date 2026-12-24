// docs/Providers/Azure/resources/ContainerService/Snapshot.md
var frontmatter = {
	"id": "Snapshot",
	"title": "Snapshot"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create/Update Snapshot",
			"id": "create-update-snapshot",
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
var contentHtml = `<h1 id="snapshot">Snapshot</h1>
<p>Provides a <strong>Snapshot</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-update-snapshot">Create/Update Snapshot</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;Snapshot&quot;,
    group: &quot;ContainerService&quot;,
    name: &quot;mySnapshot&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { key1: &quot;val1&quot;, key2: &quot;val2&quot; },
      properties: {
        creationData: {
          sourceResourceId:
            &quot;/subscriptions/subid1/resourcegroups/rg1/providers/Microsoft.ContainerService/managedClusters/cluster1/agentPools/pool0&quot;,
        },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"Snapshot"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerService"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"mySnapshot"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">key1</span>: <span class="hljs-string">"val1"</span>, <span class="hljs-attr">key2</span>: <span class="hljs-string">"val2"</span> },
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">creationData</span>: {
          <span class="hljs-attr">sourceResourceId</span>:
            <span class="hljs-string">"/subscriptions/subid1/resourcegroups/rg1/providers/Microsoft.ContainerService/managedClusters/cluster1/agentPools/pool0"</span>,
        },
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({ <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span> }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      description: 'Properties of a snapshot.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        creationData: {
          description: 'CreationData to be used to specify the source agent pool resource ID to create this snapshot.',
          type: 'object',
          properties: {
            sourceResourceId: {
              type: 'string',
              format: 'arm-id',
              description: 'This is the ARM ID of the source object to be used to create the target object.'
            }
          }
        },
        snapshotType: {
          type: 'string',
          default: 'NodePool',
          enum: [ 'NodePool' ],
          'x-ms-enum': {
            name: 'SnapshotType',
            modelAsString: true,
            values: [
              {
                value: 'NodePool',
                description: 'The snapshot is a snapshot of a node pool.'
              }
            ]
          },
          description: 'The type of a snapshot. The default is NodePool.'
        },
        kubernetesVersion: {
          readOnly: true,
          type: 'string',
          description: 'The version of Kubernetes.'
        },
        nodeImageVersion: {
          readOnly: true,
          type: 'string',
          description: 'The version of node image.'
        },
        osType: {
          readOnly: true,
          type: 'string',
          default: 'Linux',
          enum: [ 'Linux', 'Windows' ],
          'x-ms-enum': {
            name: 'OSType',
            modelAsString: true,
            values: [
              { value: 'Linux', description: 'Use Linux.' },
              { value: 'Windows', description: 'Use Windows.' }
            ]
          },
          description: 'The operating system type. The default is Linux.'
        },
        osSku: {
          readOnly: true,
          type: 'string',
          enum: [ 'Ubuntu', 'CBLMariner' ],
          'x-ms-enum': { name: 'OSSKU', modelAsString: true },
          description: 'Specifies an OS SKU. This value must not be specified if OSType is Windows.'
        },
        vmSize: {
          readOnly: true,
          type: 'string',
          description: 'The size of the VM.'
        },
        enableFIPS: {
          readOnly: true,
          type: 'boolean',
          description: 'Whether to use a FIPS-enabled OS.'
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
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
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
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'A node pool snapshot resource.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      description: 'Properties of a snapshot.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        creationData: {
          description: 'CreationData to be used to specify the source agent pool resource ID to create this snapshot.',
          type: 'object',
          properties: {
            sourceResourceId: {
              type: 'string',
              format: 'arm-id',
              description: 'This is the ARM ID of the source object to be used to create the target object.'
            }
          }
        },
        snapshotType: {
          type: 'string',
          default: 'NodePool',
          enum: [ 'NodePool' ],
          'x-ms-enum': {
            name: 'SnapshotType',
            modelAsString: true,
            values: [
              {
                value: 'NodePool',
                description: 'The snapshot is a snapshot of a node pool.'
              }
            ]
          },
          description: 'The type of a snapshot. The default is NodePool.'
        },
        kubernetesVersion: {
          readOnly: true,
          type: 'string',
          description: 'The version of Kubernetes.'
        },
        nodeImageVersion: {
          readOnly: true,
          type: 'string',
          description: 'The version of node image.'
        },
        osType: {
          readOnly: true,
          type: 'string',
          default: 'Linux',
          enum: [ 'Linux', 'Windows' ],
          'x-ms-enum': {
            name: 'OSType',
            modelAsString: true,
            values: [
              { value: 'Linux', description: 'Use Linux.' },
              { value: 'Windows', description: 'Use Windows.' }
            ]
          },
          description: 'The operating system type. The default is Linux.'
        },
        osSku: {
          readOnly: true,
          type: 'string',
          enum: [ 'Ubuntu', 'CBLMariner' ],
          'x-ms-enum': { name: 'OSSKU', modelAsString: true },
          description: 'Specifies an OS SKU. This value must not be specified if OSType is Windows.'
        },
        vmSize: {
          readOnly: true,
          type: 'string',
          description: 'The size of the VM.'
        },
        enableFIPS: {
          readOnly: true,
          type: 'boolean',
          description: 'Whether to use a FIPS-enabled OS.'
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
            },
            systemData: {
              readOnly: true,
              type: 'object',
              description: 'Azure Resource Manager metadata containing createdBy and modifiedBy information.',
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
          'x-ms-azure-resource': true
        }
      ]
    }
  ],
  description: 'A node pool snapshot resource.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/stable/2022-06-01/managedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

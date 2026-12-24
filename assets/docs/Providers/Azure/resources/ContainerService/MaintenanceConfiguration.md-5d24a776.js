// docs/Providers/Azure/resources/ContainerService/MaintenanceConfiguration.md
var frontmatter = {
	"id": "MaintenanceConfiguration",
	"title": "MaintenanceConfiguration"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create/Update Maintenance Configuration",
			"id": "create-update-maintenance-configuration",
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
var contentHtml = `<h1 id="maintenance-configuration">MaintenanceConfiguration</h1>
<p>Provides a <strong>MaintenanceConfiguration</strong> from the <strong>ContainerService</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-update-maintenance-configuration">Create/Update Maintenance Configuration</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;MaintenanceConfiguration&quot;,
    group: &quot;ContainerService&quot;,
    name: &quot;myMaintenanceConfiguration&quot;,
    properties: () => ({
      properties: {
        timeInWeek: [{ day: &quot;Monday&quot;, hourSlots: [1, 2] }],
        notAllowedTime: [
          { start: &quot;2020-11-26T03:00:00Z&quot;, end: &quot;2020-11-30T12:00:00Z&quot; },
        ],
      },
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      resource: &quot;myManagedCluster&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"MaintenanceConfiguration"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"ContainerService"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myMaintenanceConfiguration"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">timeInWeek</span>: [{ <span class="hljs-attr">day</span>: <span class="hljs-string">"Monday"</span>, <span class="hljs-attr">hourSlots</span>: [<span class="hljs-number">1</span>, <span class="hljs-number">2</span>] }],
        <span class="hljs-attr">notAllowedTime</span>: [
          { <span class="hljs-attr">start</span>: <span class="hljs-string">"2020-11-26T03:00:00Z"</span>, <span class="hljs-attr">end</span>: <span class="hljs-string">"2020-11-30T12:00:00Z"</span> },
        ],
      },
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">resource</span>: <span class="hljs-string">"myManagedCluster"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../ContainerService/ManagedCluster.md">ManagedCluster</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  allOf: [
    {
      type: 'object',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        }
      },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  properties: {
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
    },
    properties: {
      description: 'Properties of a default maintenance configuration.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        timeInWeek: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              day: {
                description: 'The day of the week.',
                type: 'string',
                enum: [
                  'Sunday',
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday'
                ],
                'x-ms-enum': { name: 'WeekDay', modelAsString: true }
              },
              hourSlots: {
                type: 'array',
                items: {
                  type: 'integer',
                  format: 'int32',
                  maximum: 23,
                  minimum: 0,
                  description: 'Hour in a day.'
                },
                title: 'A list of hours in the day used to identify a time range.',
                description: 'Each integer hour represents a time range beginning at 0m after the hour ending at the next hour (non-inclusive). 0 corresponds to 00:00 UTC, 23 corresponds to 23:00 UTC. Specifying [0, 1] means the 00:00 - 02:00 UTC time range.'
              }
            },
            description: 'Time in a week.'
          },
          'x-ms-identifiers': [],
          title: 'Time slots during the week when planned maintenance is allowed to proceed.',
          description: 'If two array entries specify the same day of the week, the applied configuration is the union of times in both entries.'
        },
        notAllowedTime: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              start: {
                type: 'string',
                format: 'date-time',
                description: 'The start of a time span'
              },
              end: {
                type: 'string',
                format: 'date-time',
                description: 'The end of a time span'
              }
            },
            title: 'A time range.',
            description: 'For example, between 2021-05-25T13:00:00Z and 2021-05-25T14:00:00Z.'
          },
          'x-ms-identifiers': [],
          description: 'Time slots on which upgrade is not allowed.'
        }
      }
    }
  },
  title: 'Planned maintenance configuration, used to configure when updates can be deployed to a Managed Cluster.',
  description: 'See [planned maintenance](https://docs.microsoft.com/azure/aks/planned-maintenance) for more information about planned maintenance.'
}
" style="position: relative;">{
  type: 'object',
  allOf: [
    {
      type: 'object',
      properties: {
        id: { readOnly: true, type: 'string', description: 'Resource ID.' },
        name: {
          readOnly: true,
          type: 'string',
          description: 'The name of the resource that is unique within a resource group. This name can be used to access the resource.'
        },
        type: {
          readOnly: true,
          type: 'string',
          description: 'Resource type'
        }
      },
      description: 'Reference to another subresource.',
      'x-ms-azure-resource': true
    }
  ],
  properties: {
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
    },
    properties: {
      description: 'Properties of a default maintenance configuration.',
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        timeInWeek: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              day: {
                description: 'The day of the week.',
                type: 'string',
                enum: [
                  'Sunday',
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday'
                ],
                'x-ms-enum': { name: 'WeekDay', modelAsString: true }
              },
              hourSlots: {
                type: 'array',
                items: {
                  type: 'integer',
                  format: 'int32',
                  maximum: 23,
                  minimum: 0,
                  description: 'Hour in a day.'
                },
                title: 'A list of hours in the day used to identify a time range.',
                description: 'Each integer hour represents a time range beginning at 0m after the hour ending at the next hour (non-inclusive). 0 corresponds to 00:00 UTC, 23 corresponds to 23:00 UTC. Specifying [0, 1] means the 00:00 - 02:00 UTC time range.'
              }
            },
            description: 'Time in a week.'
          },
          'x-ms-identifiers': [],
          title: 'Time slots during the week when planned maintenance is allowed to proceed.',
          description: 'If two array entries specify the same day of the week, the applied configuration is the union of times in both entries.'
        },
        notAllowedTime: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              start: {
                type: 'string',
                format: 'date-time',
                description: 'The start of a time span'
              },
              end: {
                type: 'string',
                format: 'date-time',
                description: 'The end of a time span'
              }
            },
            title: 'A time range.',
            description: 'For example, between 2021-05-25T13:00:00Z and 2021-05-25T14:00:00Z.'
          },
          'x-ms-identifiers': [],
          description: 'Time slots on which upgrade is not allowed.'
        }
      }
    }
  },
  title: 'Planned maintenance configuration, used to configure when updates can be deployed to a Managed Cluster.',
  description: 'See [planned maintenance](https://docs.microsoft.com/azure/aks/planned-maintenance) for more information about planned maintenance.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-06-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/containerservice/resource-manager/Microsoft.ContainerService/stable/2022-06-01/managedClusters.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

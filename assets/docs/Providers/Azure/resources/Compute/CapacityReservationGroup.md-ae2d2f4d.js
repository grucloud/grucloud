// docs/Providers/Azure/resources/Compute/CapacityReservationGroup.md
var frontmatter = {
	"id": "CapacityReservationGroup",
	"title": "CapacityReservationGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a capacity reservation group.",
			"id": "create-or-update-a-capacity-reservation-group",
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
var contentHtml = `<h1 id="capacity-reservation-group">CapacityReservationGroup</h1>
<p>Provides a <strong>CapacityReservationGroup</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-capacity-reservation-group">Create or update a capacity reservation group.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CapacityReservationGroup&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myCapacityReservationGroup&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { department: &quot;finance&quot; },
      zones: [&quot;1&quot;, &quot;2&quot;],
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CapacityReservationGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">department</span>: <span class="hljs-string">"finance"</span> },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>, <span class="hljs-string">"2"</span>],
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
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        capacityReservations: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of all capacity reservation resource ids that belong to capacity reservation group.'
        },
        virtualMachinesAssociated: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of references to all virtual machines associated to the capacity reservation group.'
        },
        instanceView: {
          readOnly: true,
          description: 'The capacity reservation group instance view which has the list of instance views for all the capacity reservations that belong to the capacity reservation group.',
          type: 'object',
          properties: {
            capacityReservations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: {
                    type: 'string',
                    readOnly: true,
                    description: 'The name of the capacity reservation.'
                  }
                },
                allOf: [
                  {
                    type: 'object',
                    properties: {
                      utilizationInfo: {
                        description: 'Unutilized capacity of the capacity reservation.',
                        type: 'object',
                        properties: {
                          virtualMachinesAllocated: {
                            type: 'array',
                            items: {
                              properties: {
                                id: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            readOnly: true,
                            description: 'A list of all virtual machines resource ids allocated against the capacity reservation.'
                          }
                        }
                      },
                      statuses: {
                        type: 'array',
                        items: {
                          properties: {
                            code: {
                              type: 'string',
                              description: 'The status code.'
                            },
                            level: {
                              type: 'string',
                              description: 'The level code.',
                              enum: [ 'Info', 'Warning', 'Error' ],
                              'x-ms-enum': {
                                name: 'StatusLevelTypes',
                                modelAsString: false
                              }
                            },
                            displayStatus: {
                              type: 'string',
                              description: 'The short localizable label for the status.'
                            },
                            message: {
                              type: 'string',
                              description: 'The detailed status message, including for alerts and error messages.'
                            },
                            time: {
                              type: 'string',
                              format: 'date-time',
                              description: 'The time of the status.'
                            }
                          },
                          description: 'Instance view status.'
                        },
                        'x-ms-identifiers': [],
                        description: 'The resource status information.'
                      }
                    },
                    description: 'The instance view of a capacity reservation that provides as snapshot of the runtime properties of the capacity reservation that is managed by the platform and can change outside of control plane operations.'
                  }
                ],
                description: 'The instance view of a capacity reservation that includes the name of the capacity reservation. It is used for the response to the instance view of a capacity reservation group.'
              },
              'x-ms-identifiers': [ 'name' ],
              readOnly: true,
              description: 'List of instance view of the capacity reservations under the capacity reservation group.'
            }
          }
        }
      },
      description: 'capacity reservation group Properties.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zones to use for this capacity reservation group. The zones can be assigned only during creation. If not provided, the group supports only regional resources in the region. If provided, enforces each capacity reservation in the group to be in one of the zones.'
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
  description: 'Specifies information about the capacity reservation group that the capacity reservations should be assigned to. <br><br> Currently, a capacity reservation can only be added to a capacity reservation group at creation time. An existing capacity reservation cannot be added or moved to another capacity reservation group.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        capacityReservations: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of all capacity reservation resource ids that belong to capacity reservation group.'
        },
        virtualMachinesAssociated: {
          type: 'array',
          items: {
            properties: {
              id: {
                readOnly: true,
                type: 'string',
                description: 'Resource Id'
              }
            },
            'x-ms-azure-resource': true
          },
          readOnly: true,
          description: 'A list of references to all virtual machines associated to the capacity reservation group.'
        },
        instanceView: {
          readOnly: true,
          description: 'The capacity reservation group instance view which has the list of instance views for all the capacity reservations that belong to the capacity reservation group.',
          type: 'object',
          properties: {
            capacityReservations: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: {
                    type: 'string',
                    readOnly: true,
                    description: 'The name of the capacity reservation.'
                  }
                },
                allOf: [
                  {
                    type: 'object',
                    properties: {
                      utilizationInfo: {
                        description: 'Unutilized capacity of the capacity reservation.',
                        type: 'object',
                        properties: {
                          virtualMachinesAllocated: {
                            type: 'array',
                            items: {
                              properties: {
                                id: {
                                  readOnly: true,
                                  type: 'string',
                                  description: 'Resource Id'
                                }
                              },
                              'x-ms-azure-resource': true
                            },
                            readOnly: true,
                            description: 'A list of all virtual machines resource ids allocated against the capacity reservation.'
                          }
                        }
                      },
                      statuses: {
                        type: 'array',
                        items: {
                          properties: {
                            code: {
                              type: 'string',
                              description: 'The status code.'
                            },
                            level: {
                              type: 'string',
                              description: 'The level code.',
                              enum: [ 'Info', 'Warning', 'Error' ],
                              'x-ms-enum': {
                                name: 'StatusLevelTypes',
                                modelAsString: false
                              }
                            },
                            displayStatus: {
                              type: 'string',
                              description: 'The short localizable label for the status.'
                            },
                            message: {
                              type: 'string',
                              description: 'The detailed status message, including for alerts and error messages.'
                            },
                            time: {
                              type: 'string',
                              format: 'date-time',
                              description: 'The time of the status.'
                            }
                          },
                          description: 'Instance view status.'
                        },
                        'x-ms-identifiers': [],
                        description: 'The resource status information.'
                      }
                    },
                    description: 'The instance view of a capacity reservation that provides as snapshot of the runtime properties of the capacity reservation that is managed by the platform and can change outside of control plane operations.'
                  }
                ],
                description: 'The instance view of a capacity reservation that includes the name of the capacity reservation. It is used for the response to the instance view of a capacity reservation group.'
              },
              'x-ms-identifiers': [ 'name' ],
              readOnly: true,
              description: 'List of instance view of the capacity reservations under the capacity reservation group.'
            }
          }
        }
      },
      description: 'capacity reservation group Properties.'
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zones to use for this capacity reservation group. The zones can be assigned only during creation. If not provided, the group supports only regional resources in the region. If provided, enforces each capacity reservation in the group to be in one of the zones.'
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
  description: 'Specifies information about the capacity reservation group that the capacity reservations should be assigned to. &lt;br&gt;&lt;br&gt; Currently, a capacity reservation can only be added to a capacity reservation group at creation time. An existing capacity reservation cannot be added or moved to another capacity reservation group.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/capacityReservation.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

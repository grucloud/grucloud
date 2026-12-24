// docs/Providers/Azure/resources/Compute/CapacityReservation.md
var frontmatter = {
	"id": "CapacityReservation",
	"title": "CapacityReservation"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or update a capacity reservation .",
			"id": "create-or-update-a-capacity-reservation",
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
var contentHtml = `<h1 id="capacity-reservation">CapacityReservation</h1>
<p>Provides a <strong>CapacityReservation</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-capacity-reservation">Create or update a capacity reservation .</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;CapacityReservation&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myCapacityReservation&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      tags: { department: &quot;HR&quot; },
      sku: { name: &quot;Standard_DS1_v2&quot;, capacity: 4 },
      zones: [&quot;1&quot;],
    }),
    dependencies: ({}) => ({
      resourceGroup: &quot;myResourceGroup&quot;,
      capacityReservationGroup: &quot;myCapacityReservationGroup&quot;,
    }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"CapacityReservation"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myCapacityReservation"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">tags</span>: { <span class="hljs-attr">department</span>: <span class="hljs-string">"HR"</span> },
      <span class="hljs-attr">sku</span>: { <span class="hljs-attr">name</span>: <span class="hljs-string">"Standard_DS1_v2"</span>, <span class="hljs-attr">capacity</span>: <span class="hljs-number">4</span> },
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>],
    }),
    <span class="hljs-attr">dependencies</span>: <span class="hljs-function">(<span class="hljs-params">{}</span>) =&gt;</span> ({
      <span class="hljs-attr">resourceGroup</span>: <span class="hljs-string">"myResourceGroup"</span>,
      <span class="hljs-attr">capacityReservationGroup</span>: <span class="hljs-string">"myCapacityReservationGroup"</span>,
    }),
  },
];

</code></pre>
<h2 id="dependencies">Dependencies</h2>
<ul>
<li><a href="../Resources/ResourceGroup.md">ResourceGroup</a></li>
<li><a href="../Compute/CapacityReservationGroup.md">CapacityReservationGroup</a></li>
</ul>
<h2 id="swagger-schema">Swagger Schema</h2>
<pre><code class="language-json hljs" data-code="{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        reservationId: {
          readOnly: true,
          type: 'string',
          description: 'A unique id generated and assigned to the capacity reservation by the platform which does not change throughout the lifetime of the resource.'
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
          description: 'A list of all virtual machine resource ids that are associated with the capacity reservation.'
        },
        provisioningTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The date time when the capacity reservation was last updated.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The Capacity reservation instance view.',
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
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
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
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Capacity Reservation resource was created.<br><br>Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Properties of the Capacity reservation.'
    },
    sku: {
      description: &quot;SKU of the resource for which capacity needs be reserved. The SKU name and capacity is required to be set. Currently VM Skus with the capability called 'CapacityReservationSupported' set to true are supported. Refer to List Microsoft.Compute SKUs in a region (https://docs.microsoft.com/rest/api/compute/resourceskus/list) for supported values.&quot;,
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zone to use for this capacity reservation. The zone has to be single value and also should be part for the list of zones specified during the capacity reservation group creation. The zone can be assigned only during creation. If not provided, the reservation supports only non-zonal deployments. If provided, enforces VM/VMSS using this capacity reservation to be in same zone.'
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
  required: [ 'sku' ],
  description: 'Specifies information about the capacity reservation.'
}
" style="position: relative;">{
  type: 'object',
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      type: 'object',
      properties: {
        reservationId: {
          readOnly: true,
          type: 'string',
          description: 'A unique id generated and assigned to the capacity reservation by the platform which does not change throughout the lifetime of the resource.'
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
          description: 'A list of all virtual machine resource ids that are associated with the capacity reservation.'
        },
        provisioningTime: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'The date time when the capacity reservation was last updated.'
        },
        provisioningState: {
          readOnly: true,
          type: 'string',
          description: 'The provisioning state, which only appears in the response.'
        },
        instanceView: {
          readOnly: true,
          description: 'The Capacity reservation instance view.',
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
                  code: { type: 'string', description: 'The status code.' },
                  level: {
                    type: 'string',
                    description: 'The level code.',
                    enum: [ 'Info', 'Warning', 'Error' ],
                    'x-ms-enum': { name: 'StatusLevelTypes', modelAsString: false }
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
          }
        },
        timeCreated: {
          readOnly: true,
          type: 'string',
          format: 'date-time',
          description: 'Specifies the time at which the Capacity Reservation resource was created.&lt;br&gt;&lt;br&gt;Minimum api-version: 2022-03-01.'
        }
      },
      description: 'Properties of the Capacity reservation.'
    },
    sku: {
      description: "SKU of the resource for which capacity needs be reserved. The SKU name and capacity is required to be set. Currently VM Skus with the capability called 'CapacityReservationSupported' set to true are supported. Refer to List Microsoft.Compute SKUs in a region (https://docs.microsoft.com/rest/api/compute/resourceskus/list) for supported values.",
      properties: {
        name: { type: 'string', description: 'The sku name.' },
        tier: {
          type: 'string',
          description: 'Specifies the tier of virtual machines in a scale set.&lt;br /&gt;&lt;br /&gt; Possible Values:&lt;br /&gt;&lt;br /&gt; **Standard**&lt;br /&gt;&lt;br /&gt; **Basic**'
        },
        capacity: {
          type: 'integer',
          format: 'int64',
          description: 'Specifies the number of virtual machines in the scale set.'
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Availability Zone to use for this capacity reservation. The zone has to be single value and also should be part for the list of zones specified during the capacity reservation group creation. The zone can be assigned only during creation. If not provided, the reservation supports only non-zonal deployments. If provided, enforces VM/VMSS using this capacity reservation to be in same zone.'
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
  required: [ 'sku' ],
  description: 'Specifies information about the capacity reservation.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/capacityReservation.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };

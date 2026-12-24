// docs/Providers/Azure/resources/Compute/ProximityPlacementGroup.md
var frontmatter = {
	"id": "ProximityPlacementGroup",
	"title": "ProximityPlacementGroup"
};
var toc = { "children": [
	{
		"value": "Examples",
		"id": "examples",
		"level": 2,
		"children": [{
			"value": "Create or Update a proximity placement group.",
			"id": "create-or-update-a-proximity-placement-group",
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
var contentHtml = `<h1 id="proximity-placement-group">ProximityPlacementGroup</h1>
<p>Provides a <strong>ProximityPlacementGroup</strong> from the <strong>Compute</strong> group</p>
<h2 id="examples">Examples</h2>
<h3 id="create-or-update-a-proximity-placement-group">Create or Update a proximity placement group.</h3>
<pre><code class="language-js hljs" data-code="exports.createResources = () => [
  {
    type: &quot;ProximityPlacementGroup&quot;,
    group: &quot;Compute&quot;,
    name: &quot;myProximityPlacementGroup&quot;,
    properties: () => ({
      location: &quot;westus&quot;,
      zones: [&quot;1&quot;],
      properties: {
        proximityPlacementGroupType: &quot;Standard&quot;,
        intent: { vmSizes: [&quot;Basic_A0&quot;, &quot;Basic_A2&quot;] },
      },
    }),
    dependencies: ({}) => ({ resourceGroup: &quot;myResourceGroup&quot; }),
  },
];

" style="position: relative;"><span class="hljs-built_in">exports</span>.<span class="hljs-property">createResources</span> = <span class="hljs-function">() =&gt;</span> [
  {
    <span class="hljs-attr">type</span>: <span class="hljs-string">"ProximityPlacementGroup"</span>,
    <span class="hljs-attr">group</span>: <span class="hljs-string">"Compute"</span>,
    <span class="hljs-attr">name</span>: <span class="hljs-string">"myProximityPlacementGroup"</span>,
    <span class="hljs-attr">properties</span>: <span class="hljs-function">() =&gt;</span> ({
      <span class="hljs-attr">location</span>: <span class="hljs-string">"westus"</span>,
      <span class="hljs-attr">zones</span>: [<span class="hljs-string">"1"</span>],
      <span class="hljs-attr">properties</span>: {
        <span class="hljs-attr">proximityPlacementGroupType</span>: <span class="hljs-string">"Standard"</span>,
        <span class="hljs-attr">intent</span>: { <span class="hljs-attr">vmSizes</span>: [<span class="hljs-string">"Basic_A0"</span>, <span class="hljs-string">"Basic_A2"</span>] },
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
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Describes the properties of a Proximity Placement Group.',
      properties: {
        proximityPlacementGroupType: {
          type: 'string',
          description: 'Specifies the type of the proximity placement group. <br><br> Possible values are: <br><br> **Standard** : Co-locate resources within an Azure region or Availability Zone. <br><br> **Ultra** : For future use.',
          enum: [ 'Standard', 'Ultra' ],
          'x-ms-enum': { name: 'ProximityPlacementGroupType', modelAsString: true }
        },
        virtualMachines: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all virtual machines in the proximity placement group.'
        },
        virtualMachineScaleSets: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all virtual machine scale sets in the proximity placement group.'
        },
        availabilitySets: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all availability sets in the proximity placement group.'
        },
        colocationStatus: {
          description: 'Describes colocation status of the Proximity Placement Group.',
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
          }
        },
        intent: {
          type: 'object',
          properties: {
            vmSizes: {
              type: 'array',
              description: 'Specifies possible sizes of virtual machines that can be created in the proximity placement group.',
              items: {
                type: 'string',
                description: 'Specifies the size of the virtual machine. Recommended way to get the list of available sizes is using these APIs: <br><br> [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes) <br><br> [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list) <br><br> [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). <br><br> The available VM sizes depend on region and availability set.'
              }
            }
          },
          description: 'Specifies the user intent of the proximity placement group.'
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Specifies the Availability Zone where virtual machine, virtual machine scale set or availability set associated with the  proximity placement group can be created.'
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
  description: 'Specifies information about the proximity placement group.'
}
" style="position: relative;">{
  properties: {
    properties: {
      'x-ms-client-flatten': true,
      description: 'Describes the properties of a Proximity Placement Group.',
      properties: {
        proximityPlacementGroupType: {
          type: 'string',
          description: 'Specifies the type of the proximity placement group. &lt;br&gt;&lt;br&gt; Possible values are: &lt;br&gt;&lt;br&gt; **Standard** : Co-locate resources within an Azure region or Availability Zone. &lt;br&gt;&lt;br&gt; **Ultra** : For future use.',
          enum: [ 'Standard', 'Ultra' ],
          'x-ms-enum': { name: 'ProximityPlacementGroupType', modelAsString: true }
        },
        virtualMachines: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all virtual machines in the proximity placement group.'
        },
        virtualMachineScaleSets: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all virtual machine scale sets in the proximity placement group.'
        },
        availabilitySets: {
          readOnly: true,
          type: 'array',
          items: {
            allOf: [
              {
                properties: { id: { type: 'string', description: 'Resource Id' } },
                'x-ms-azure-resource': true
              }
            ],
            properties: {
              colocationStatus: {
                description: 'Describes colocation status of a resource in the Proximity Placement Group.',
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
                }
              }
            }
          },
          description: 'A list of references to all availability sets in the proximity placement group.'
        },
        colocationStatus: {
          description: 'Describes colocation status of the Proximity Placement Group.',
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
          }
        },
        intent: {
          type: 'object',
          properties: {
            vmSizes: {
              type: 'array',
              description: 'Specifies possible sizes of virtual machines that can be created in the proximity placement group.',
              items: {
                type: 'string',
                description: 'Specifies the size of the virtual machine. Recommended way to get the list of available sizes is using these APIs: &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes) &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list) &lt;br&gt;&lt;br&gt; [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). &lt;br&gt;&lt;br&gt; The available VM sizes depend on region and availability set.'
              }
            }
          },
          description: 'Specifies the user intent of the proximity placement group.'
        }
      }
    },
    zones: {
      type: 'array',
      items: { type: 'string' },
      description: 'Specifies the Availability Zone where virtual machine, virtual machine scale set or availability set associated with the  proximity placement group can be created.'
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
  description: 'Specifies information about the proximity placement group.'
}
</code></pre>
<h2 id="misc">Misc</h2>
<p>The resource version is <code>2022-03-01</code>.</p>
<p>The Swagger schema used to generate this documentation can be found <a href="https://github.com/Azure/azure-rest-api-specs/tree/main/specification/compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2022-03-01/proximityPlacementGroup.json">here</a>.</p>`;
export { breadcrumbs, contentHtml, frontmatter, paginationNav, toc };
